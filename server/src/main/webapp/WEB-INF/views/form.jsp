<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.List" %>
<%@ page import="ru.itmo.web.lab2.ResultRow" %>
<%
  List<String> radii = List.of("1", "1.5", "2", "2.5", "3");
  String selectedRadius = request.getParameter("radius");
  if (selectedRadius == null || !radii.contains(selectedRadius)) {
      selectedRadius = "3";
  }

  @SuppressWarnings("unchecked")
  List<ResultRow> results = (List<ResultRow>) session.getAttribute("results");
%>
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
  <span>Вариант: 69559424</span>
</div>

<div class="graph-from-container">
  <div class="panel graph-panel">
    <canvas id="canvas" class="interactive-graph"
            aria-label="Область на координатной плоскости"></canvas>
  </div>

  <div class="panel form-panel">
    <form id="pointForm"
          class="point-form"
          action="${pageContext.request.contextPath}/controller"
          method="post">
      <fieldset>
        <legend>X</legend>
        <select name="x" id="x" aria-label="X" aria-describedby="xError">
          <option value="">Выберите X</option>
          <% for (int x = -4; x <= 4; x++) { %>
            <option value="<%= x %>"><%= x %></option>
          <% } %>
        </select>
        <p class="point-form__error" id="xError" role="status"></p>
      </fieldset>

      <div>
        <div class="point-form__field">
          <label for="y">Y</label>
          <input class="point-form__y" id="y" type="text" name="y" maxlength="10"
                 inputmode="decimal" placeholder="−5 &lt; Y &lt; 3"
                 aria-describedby="yError">
        </div>
        <p class="point-form__error" id="yError" role="status"></p>
      </div>

      <fieldset>
        <legend>R</legend>
        <select name="r" id="r" aria-label="R" aria-describedby="rError">
          <option value="">Выберите R</option>
          <% for (String radius : radii) { %>
            <option value="<%= radius %>" <%= radius.equals(selectedRadius) ? "selected" : "" %>>
              <%= radius %>
            </option>
          <% } %>
        </select>
        <p class="point-form__error" id="rError" role="status"></p>
      </fieldset>

      <div>
        <button class="point-form__submit" type="submit">Отправить форму</button>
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
        <% if (results != null) {
             for (ResultRow item : results) { %>
          <tr>
            <td><%= item.x() %></td>
            <td><%= item.y() %></td>
            <td><%= item.r() %></td>
            <td><%= item.hit() ? "Попадание" : "Промах" %></td>
            <td><%= item.currentTime() %></td>
            <td><%= item.executionTime() %></td>
          </tr>
        <%   }
           } %>
      </tbody>
    </table>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/script.js"></script>
</body>
</html>