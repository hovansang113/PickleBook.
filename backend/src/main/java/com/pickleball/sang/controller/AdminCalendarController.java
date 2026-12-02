package com.pickleball.sang.controller;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import com.pickleball.sang.dto.admin.AdminCalendarBookingResponse;
import com.pickleball.sang.dto.admin.AdminCalendarDayResponse;
import com.pickleball.sang.entity.booking.BookingStatus;
import com.pickleball.sang.service.AdminCalendarService;

@RestController
@RequestMapping("/api/admin/calendar")
public class AdminCalendarController {
    private final AdminCalendarService calendarService;

    public AdminCalendarController(AdminCalendarService calendarService) {
        this.calendarService = calendarService;
    }

    @GetMapping
    public List<AdminCalendarDayResponse> getMonth(
            @RequestParam @DateTimeFormat(pattern = "uuuu-MM") YearMonth month,
            @RequestParam(required = false) Long courtId,
            @RequestParam(required = false) BookingStatus status) {
        return calendarService.getMonth(month, courtId, status);
    }

    @GetMapping("/day")
    public List<AdminCalendarBookingResponse> getDay(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Long courtId,
            @RequestParam(required = false) BookingStatus status) {
        return calendarService.getDay(date, courtId, status);
    }

    @ExceptionHandler({ MethodArgumentTypeMismatchException.class, MissingServletRequestParameterException.class })
    public ResponseEntity<Void> invalidCalendarParameters() {
        return ResponseEntity.badRequest().build();
    }
}
