package com.pickleball.sang.dto.admin;

import java.time.LocalDate;

public record AdminCalendarDayResponse(LocalDate date, int bookingCount, long reservedCount) {}
