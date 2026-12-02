package com.pickleball.sang.dto.admin;

import java.time.LocalTime;

import com.pickleball.sang.entity.booking.BookingStatus;

public record AdminCalendarBookingResponse(
        Long id,
        Long courtId,
        String courtName,
        String customerName,
        String customerPhone,
        LocalTime startTime,
        LocalTime endTime,
        BookingStatus status,
        boolean reserved) {}
