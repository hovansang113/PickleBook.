package com.pickleball.sang.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.util.List;

import org.junit.jupiter.api.Test;

import com.pickleball.sang.dto.admin.AdminCalendarBookingResponse;
import com.pickleball.sang.dto.admin.AdminCalendarDayResponse;
import com.pickleball.sang.entity.booking.Booking;
import com.pickleball.sang.entity.booking.BookingStatus;
import com.pickleball.sang.entity.courts.Court;
import com.pickleball.sang.entity.user.User;
import com.pickleball.sang.repository.BookingRespository;
import com.pickleball.sang.repository.BookingRespository.CalendarBookingState;

class AdminCalendarServiceTest {
    private final BookingRespository repository = mock(BookingRespository.class);
    private final AdminCalendarService service = new AdminCalendarService(repository);

    @Test
    void countsOnlyReservationsThatStillRepresentAReservedCourt() {
        YearMonth month = YearMonth.of(2024, 2);
        LocalDate first = month.atDay(1);
        LocalDate last = month.atEndOfMonth();
        LocalDateTime now = LocalDateTime.now();

        when(repository.findCalendarBookingStates(first, last, 2L, null)).thenReturn(List.of(
                state(last, BookingStatus.CANCELLED, null),
                state(first, BookingStatus.CONFIRMED, null),
                state(first, BookingStatus.COMPLETED, null),
                state(first, BookingStatus.PENDING_PAYMENT, now.plusMinutes(5)),
                state(first, BookingStatus.PENDING_PAYMENT, now.minusMinutes(5)),
                state(first, BookingStatus.NO_SHOW, null)));

        assertEquals(List.of(
                new AdminCalendarDayResponse(first, 5, 3),
                new AdminCalendarDayResponse(last, 1, 0)),
                service.getMonth(month, 2L, null));
    }

    @Test
    void returnsTheCustomerCourtAndTimeForTheSelectedDate() {
        LocalDate date = LocalDate.of(2026, 12, 2);
        Court court = new Court();
        court.setId(2L);
        court.setName("Sân 2");
        User customer = new User();
        customer.setName("Khách A");
        customer.setPhone("0900000000");
        Booking booking = new Booking();
        booking.setId(7L);
        booking.setBookingDate(date);
        booking.setStartTime(LocalTime.of(8, 0));
        booking.setEndTime(LocalTime.of(9, 0));
        booking.setCourt(court);
        booking.setUser(customer);
        booking.setStatus(BookingStatus.CONFIRMED);
        when(repository.findCalendarBookings(date, 2L, BookingStatus.CONFIRMED)).thenReturn(List.of(booking));

        assertEquals(List.of(new AdminCalendarBookingResponse(7L, 2L, "Sân 2", "Khách A",
                "0900000000", LocalTime.of(8, 0), LocalTime.of(9, 0), BookingStatus.CONFIRMED, true)),
                service.getDay(date, 2L, BookingStatus.CONFIRMED));
    }

    private static CalendarBookingState state(LocalDate date, BookingStatus status, LocalDateTime expiresAt) {
        CalendarBookingState row = mock(CalendarBookingState.class);
        when(row.getBookingDate()).thenReturn(date);
        when(row.getStatus()).thenReturn(status);
        when(row.getExpiresAt()).thenReturn(expiresAt);
        return row;
    }
}
