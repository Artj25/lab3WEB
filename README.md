# Лабораторная работа № 3 · Servlets и JSP

Адаптация ветки [lab/servlets-jsp](https://github.com/Saikyow/Web/tree/lab/servlets-jsp) под вариант с четвертью круга в I четверти, прямоугольником во II и треугольником в III. Границы фигур включены.

| Фигура | Условие попадания |
| --- | --- |
| Четверть круга | `x ≥ 0`, `y ≥ 0`, `x² + y² ≤ R²` |
| Прямоугольник | `−R ≤ x ≤ 0`, `0 ≤ y ≤ R/2` |
| Треугольник | `x ≤ 0`, `y ≤ 0`, `2x + y ≥ −R` |

Форма отправляет GET-запрос на `ControllerServlet`. В ней X выбирается из целых от −3 до 5, Y вводится текстом в открытом интервале (−5; 5), а R выбирается из целых от 1 до 5. Клик по графику использует координаты выбранной точки с дробной частью. Для клика сначала выберите R.

`ControllerServlet` открывает форму JSP или передаёт запрос с координатами в `AreaCheckServlet`. Страница результата показывает параметры, попадание или промах и отмечает точку на графике. История хранится в `ServletContext`, доступна всем посетителям этого экземпляра приложения и сбрасывается при его перезапуске.

## Данные в шапке

Заполните `studentName`, `studentGroup` и `variantNumber` в файле `server/src/main/webapp/WEB-INF/web.xml` перед сборкой.

## Сборка

В архиве есть `server.war` для запуска с полями-заглушками в шапке. После заполнения данных соберите новый WAR.

Понадобятся JDK 17 или 21 и доступ Gradle к Maven Central.

```bash
cd server
./gradlew clean war
```

Gradle создаст `server/build/libs/server.war` относительно корня проекта. В Windows команда сборки — `gradlew.bat clean war`.

## WildFly в режиме standalone

Подойдёт WildFly с поддержкой Jakarta Servlet 6.0 и JSP, например стандартный WildFly 39. Укажите свой `WILDFLY_HOME` и присвойте `PORTBASE` выданный номер HTTP-порта. При стандартном наборе портов WildFly смещение относительно 8080 переносит весь набор на нужные номера. Флаг `-b 0.0.0.0` открывает HTTP на всех IPv4-интерфейсах.

Из корня проекта после сборки выполните команды ниже. Для запуска WAR из архива подставьте `server.war` вместо `server/build/libs/server.war`.

```bash
cp server/build/libs/server.war "$WILDFLY_HOME/standalone/deployments/"
"$WILDFLY_HOME/bin/standalone.sh" -c standalone.xml -b 0.0.0.0 \
  -Djboss.socket.binding.port-offset="$((PORTBASE - 8080))"
```

Откройте `http://<адрес-сервера>:<PORTBASE>/server/`.

[Документация WildFly](https://docs.wildfly.org/39/Admin_Guide.html)
