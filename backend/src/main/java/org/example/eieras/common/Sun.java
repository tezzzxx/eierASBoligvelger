package org.example.eieras.common;

public enum Sun {
    MORNING(6, 13),
    ALL_DAY(8, 19),
    EVENING(15, 21);

    private final int fromHour;
    private final int toHour;

    Sun(int fromHour, int toHour) {
        this.fromHour = fromHour;
        this.toHour = toHour;
    }

    public int getFromHour() {
        return fromHour;
    }

    public int getToHour() {
        return toHour;
    }

    public boolean hasMorningSun() {
        return fromHour < 12;
    }

    public boolean hasEveningSun() {
        return toHour >= 18;
    }
}