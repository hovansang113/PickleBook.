package com.pickleball.sang.repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.pickleball.sang.entity.booking.BookingStatus;
import com.pickleball.sang.entity.booking.Booking;

@Repository
public interface BookingRespository extends JpaRepository<Booking, Long> {

    interface CalendarBookingState {
        LocalDate getBookingDate();
        BookingStatus getStatus();
        LocalDateTime getExpiresAt();
    }

    @Query("""
            select b.bookingDate as bookingDate, b.status as status, b.expiresAt as expiresAt
            from Booking b
            where b.bookingDate between :firstDay and :lastDay
                and (:courtId is null or b.court.id = :courtId)
                and (:status is null or b.status = :status)
            """)
    List<CalendarBookingState> findCalendarBookingStates(
            @Param("firstDay") LocalDate firstDay, @Param("lastDay") LocalDate lastDay,
            @Param("courtId") Long courtId, @Param("status") BookingStatus status);

    @Query("""
            select b from Booking b
            join fetch b.user
            join fetch b.court
            where b.bookingDate = :date
                and (:courtId is null or b.court.id = :courtId)
                and (:status is null or b.status = :status)
            order by b.startTime, b.court.id, b.id
            """)
    List<Booking> findCalendarBookings(@Param("date") LocalDate date,
            @Param("courtId") Long courtId, @Param("status") BookingStatus status);

    List<Booking> findByUserId(Long userId);

    List<Booking> findByCourtIdAndBookingDate(Long courtId, LocalDate bookingDate);

    boolean existsByCourtIdAndBookingDateAndStartTime(Long courtId, LocalDate bookingDate, LocalTime startTime);

    List<Booking> findByStatusAndExpiresAtBefore(BookingStatus status, LocalDateTime now);

    List<Booking> findTop5ByOrderByIdDesc();

    long countByBookingDateAndStatusIn(LocalDate bookingDate, List<BookingStatus> statuses);

    boolean existsByCourtId(Long courtId);

    List<Booking> findByStatus(BookingStatus status);

    long countByUserIdAndStatus(Long userId, BookingStatus status);
}
