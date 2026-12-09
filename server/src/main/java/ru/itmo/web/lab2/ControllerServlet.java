package ru.itmo.web.lab2;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

@WebServlet("/controller")
public class ControllerServlet extends HttpServlet {

    private static final String FORM_VIEW = "/WEB-INF/views/form.jsp";

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setHeader("Cache-Control", "no-store");
        request.getRequestDispatcher(FORM_VIEW).forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setHeader("Cache-Control", "no-store");

        boolean hasPointParams = request.getParameter("x") != null
                || request.getParameter("y") != null
                || request.getParameter("r") != null;

        String destination = hasPointParams ? "/area-check" : FORM_VIEW;
        request.getRequestDispatcher(destination).forward(request, response);
    }
}