// проверка отрисовщика
package ru.itmo.web.lab2;

import java.math.BigDecimal;

public final class AreaChecker {

    private static final BigDecimal TWO = BigDecimal.valueOf(2);

    private AreaChecker() {
    }

    public static boolean isHit(Point point) {
        BigDecimal x = point.x();
        BigDecimal y = point.y();
        BigDecimal r = point.r();
        BigDecimal halfR = r.divide(TWO);

        boolean inSquare = x.signum() >= 0 && x.compareTo(r) <= 0
                && y.signum() >= 0 && y.compareTo(r) <= 0;

        boolean inTriangle = x.signum() <= 0 && y.signum() <= 0
                && x.add(y).compareTo(halfR.negate()) >= 0;

        boolean inQuarterCircle = x.signum() >= 0 && y.signum() <= 0
                && x.multiply(x).add(y.multiply(y))
                .compareTo(halfR.multiply(halfR)) <= 0;

        return inSquare || inTriangle || inQuarterCircle;
    }
}
