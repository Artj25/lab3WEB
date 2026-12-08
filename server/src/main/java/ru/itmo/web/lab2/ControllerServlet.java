package ru.itmo.web.lab2;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

@WebServlet("/controller")
public class ControllerServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setHeader("Cache-Control", "no-store");

        boolean hasPointParam = request.getParameter("x") != null
                || request.getParameter("y") != null
                || request.getParameter("r") != null;
        String destination = hasPointParam ? "/area-check" : "/WEB-INF/views/form.jsp";
        request.getRequestDispatcher(destination).forward(request, response);
    }
}
