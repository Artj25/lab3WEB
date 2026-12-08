<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" session="false" %>
<%@ page import="java.util.List" %>
<%@ page import="ru.itmo.web.lab2.ResultRow" %>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet"
        href="${pageContext.request.contextPath}/css/style.css">
  <title>Лабораторная работа №3</title>
</head>
<body>

<div id="header">
  <span>Выполнил: Рзаев Артур</span>
  <span>Группа: P3232</span>
  <span>Вариант: 96949693</span>
</div>


<div class="graph-from-container">

<div class="panel graph-panel">
  <canvas id="canvas" class="interactive-graph" aria-label="Область на координатной плоскости"></canvas>
</div>

<div class="panel form-panel">
  <form id="pointForm"
        class="point-form"
        action="${pageContext.request.contextPath}/controller"
        method="get">
  <fieldset>
    <legend>X</legend>
    <% for (int x = -3; x <= 5; x++) { %>
      <input type="radio" name="x" id="x-<%= x + 3 %>" value="<%= x %>">
      <label for="x-<%= x + 3 %>"><%= x %></label>
    <% } %>
    <p class="point-form__error" id="xError" role="status"></p>
  </fieldset>
  <div>
    <div class="point-form__field">
      <label for="y">Y</label>
      <input class="point-form__y" id="y" type="text" name="y" maxlength="10"
             inputmode="decimal" placeholder="−5 < Y < 5" aria-describedby="yError">
    </div>
    <p class="point-form__error" id="yError" role="status"></p>
  </div>
  <fieldset>
    <legend>R</legend>
    <% for (int r = 1; r <= 5; r++) { %>
    <input type="radio" name="r" id="r-<%= r %>" value="<%= r %>"
           <%= r == 5 ? "checked" : "" %>>
      <label for="r-<%= r %>"><%= r %></label>
    <% } %>
    <p class="point-form__error" id="rError" role="status"></p>
  </fieldset>
  <div>
    <button
      class="point-form__submit"
      type="submit"
    >
    Отправить форму
    </button>
  </div>
</form>
</div>

</div>
<div class="panel results" id="result">
  <div class="results__scroll">
    <table class="results__table" id="resultTable">
      <caption class="results__caption">Таблица результатов</caption>

      <thead>
      <tr>
        <th class="results__heading" scope="col">X</th>
        <th class="results__heading" scope="col">Y</th>
        <th class="results__heading" scope="col">R</th>
        <th class="results__heading" scope="col">Результат попадания</th>
        <th class="results__heading" scope="col">Текущее время</th>
        <th class="results__heading" scope="col">Время выполнения</th>
      </tr>
      </thead>
      <tbody>
      <%
        @SuppressWarnings("unchecked")
        List<ResultRow> results = (List<ResultRow>) application.getAttribute("results");
        if (results != null) {
          for (ResultRow item : results) {
      %>
        <tr>
          <td><%= item.x() %></td>
          <td><%= item.y() %></td>
          <td><%= item.r() %></td>
          <td><%= item.hit() ? "Попадание" : "Промах" %></td>
          <td><%= item.currentTime() %></td>
          <td><%= item.executionTime() %></td>
        </tr>
      <%
          }
        }
      %>
      </tbody>
    </table>

  </div>

</div>

<script src="${pageContext.request.contextPath}/js/script.js"></script>
</body>
</html>
