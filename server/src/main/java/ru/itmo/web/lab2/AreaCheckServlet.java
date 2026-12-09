package ru.itmo.web.lab2;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@WebServlet("/area-check")
public class AreaCheckServlet extends HttpServlet {

    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("HH:mm:ss");

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        if (request.getDispatcherType() != DispatcherType.FORWARD) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }

        long startTime = System.nanoTime();
        Map<String, String> params = new HashMap<>();
        for (String name : List.of("x", "y", "r")) {
            String[] values = request.getParameterValues(name);
            if (values == null || values.length != 1) {
                response.sendError(HttpServletResponse.SC_BAD_REQUEST,
                        "Передайте одно значение для параметра " + name);
                return;
            }
            params.put(name, values[0]);
        }

        Point point;
        try {
            point = PointValidator.validate(params, "graph".equals(request.getParameter("source")));
        } catch (IllegalArgumentException e) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, e.getMessage());
            return;
        }

        boolean hit = AreaChecker.isHit(point);
        String executionTime = String.format(Locale.ROOT,
                "%.3f мс", (System.nanoTime() - startTime) / 1_000_000.0);
        ResultRow result = new ResultRow(
                point.x().stripTrailingZeros().toPlainString(),
                point.y().stripTrailingZeros().toPlainString(),
                point.r().stripTrailingZeros().toPlainString(),
                hit,
                LocalTime.now().format(TIME_FORMAT),
                executionTime);

        HttpSession session = request.getSession();
        synchronized (session) {
            @SuppressWarnings("unchecked")
            List<ResultRow> previousResults =
                    (List<ResultRow>) session.getAttribute("results");

            List<ResultRow> history = new ArrayList<>();
            history.add(result);
            if (previousResults != null) {
                history.addAll(previousResults);
            }

            session.setAttribute("results", List.copyOf(history));
        }

        request.setAttribute("result", result);
        request.getRequestDispatcher("/WEB-INF/views/result.jsp").forward(request, response);
    }
}
