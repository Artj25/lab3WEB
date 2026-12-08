<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" session="false" %>
<%@ page import="ru.itmo.web.lab2.ResultRow" %>
<% ResultRow result = (ResultRow) request.getAttribute("result"); %>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
  <title>Результат проверки</title>
</head>
<body>
  <h1>Результат проверки</h1>
  <div class="graph-from-container">
    <div class="panel graph-panel">
      <canvas id="canvas" data-radius="<%= result.r() %>"
              aria-label="Область и проверенная точка"></canvas>
    </div>
    <div class="panel form-panel">
      <table class="results__table" id="resultTable">
        <thead>
          <tr>
            <th scope="col">X</th>
            <th scope="col">Y</th>
            <th scope="col">R</th>
            <th scope="col">Результат</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><%= result.x() %></td>
            <td><%= result.y() %></td>
            <td><%= result.r() %></td>
            <td><%= result.hit() ? "Попадание" : "Промах" %></td>
          </tr>
        </tbody>
      </table>
      <p><a href="${pageContext.request.contextPath}/controller?radius=<%= result.r() %>">Вернуться к форме</a></p>
    </div>
  </div>
  <script src="${pageContext.request.contextPath}/js/script.js"></script>
</body>
</html>
