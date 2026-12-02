package com.pickleball.sang.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.TreeMap;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.pickleball.sang.dto.admin.AdminCalendarBookingResponse;
import com.pickleball.sang.dto.admin.AdminCalendarDayResponse;
import com.pickleball.sang.entity.booking.BookingStatus;
import com.pickleball.sang.repository.BookingRespository;
import com.pickleball.sang.repository.BookingRespository.CalendarBookingState;

@Service
public class AdminCalendarService {
    private final BookingRespository bookingRepository;

    public AdminCalendarService(BookingRespository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public List<AdminCalendarDayResponse> getMonth(YearMonth month, Long courtId, BookingStatus status) {
        LocalDateTime now = LocalDateTime.now();
        var byDate = bookingRepository.findCalendarBookingStates(month.atDay(1), month.atEndOfMonth(), courtId, status)
                .stream()
                .collect(Collectors.groupingBy(CalendarBookingState::getBookingDate, TreeMap::new, Collectors.toList()));
        return byDate.entrySet().stream()
                .map(entry -> new AdminCalendarDayResponse(
                        entry.getKey(),
                        entry.getValue().size(),
                        entry.getValue().stream()
                                .filter(booking -> isReserved(booking.getStatus(), booking.getExpiresAt(), now))
                                .count()))
                .toList();
    }

    public List<AdminCalendarBookingResponse> getDay(LocalDate date, Long courtId, BookingStatus status) {
        LocalDateTime now = LocalDateTime.now();
        return bookingRepository.findCalendarBookings(date, courtId, status).stream()
                .map(booking -> new AdminCalendarBookingResponse(
                        booking.getId(),
                        booking.getCourt().getId(),
                        booking.getCourt().getName(),
                        booking.getUser().getName(),
                        booking.getUser().getPhone(),
                        booking.getStartTime(),
                        booking.getEndTime(),
                        booking.getStatus(),
                        isReserved(booking.getStatus(), booking.getExpiresAt(), now)))
                .toList();
    }

    private boolean isReserved(BookingStatus status, LocalDateTime expiresAt, LocalDateTime now) {
        return switch (status) {
            case CONFIRMED, COMPLETED -> true;
            case PENDING_PAYMENT -> expiresAt == null || expiresAt.isAfter(now);
            case CANCELLED, NO_SHOW -> false;
        };
    }
}
