// Small date/time helpers. They wrap the built-in toLocaleDateString/getUTC*
// methods so the components stay short and readable.

// City local time from the API's dt (UTC seconds) + timezone (offset seconds).
export function formatTime(dt, timezone) {
    const local = new Date((dt + timezone) * 1000);
    const hours = String(local.getUTCHours()).padStart(2, "0");
    const minutes = String(local.getUTCMinutes()).padStart(2, "0");
    return `${ hours }:${ minutes }`;
}

// "13.10.2023" — today's date for the card.
export function formatDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    return `${ day }.${ month }.${ now.getFullYear() }`;
}

// "Friday" — today's weekday.
export function formatWeekday() {
    return new Date().toLocaleDateString("en-US", { weekday: "long" });
}

// "7 AM" — hour label for the hourly chart.
export function formatHour(dt) {
    return new Date(dt * 1000).toLocaleTimeString("en-US", { hour: "numeric" });
}

// "Fri, Oct 13" — day label for the weekly forecast.
export function formatDay(dt) {
    return new Date(dt * 1000).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
    });
}

// { monthYear: "October 2023", weekday: "Friday", day: 13 } for the hero banner.
export function getHeroDate() {
    const now = new Date();
    return {
        monthYear: now.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
        weekday: now.toLocaleDateString("en-US", { weekday: "long" }),
        day: now.getDate(),
    };
}