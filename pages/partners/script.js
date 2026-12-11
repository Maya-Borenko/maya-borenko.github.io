function syncHeaderBlocks() {
  const titleCard = document.getElementById("mainTitleCard");
  const dateCard = document.querySelector(".weather-time-wrapper");
  if (titleCard && dateCard) {
    dateCard.style.minHeight = titleCard.offsetHeight + "px";
  }
}
window.addEventListener("resize", syncHeaderBlocks);
const partnersAll = [
  {
    src: "./img/partners/rostec.jpg",
    alt: "Госкорпорация Ростех",
    name: "Госкорпорация Ростех",
    key: "rostec",
    weight: 1,
  },
  {
    src: "./img/partners/rosatom.jpg",
    alt: "Росатом",
    name: "Росатом",
    key: "rosatom",
    weight: 1,
  },
  {
    src: "./img/partners/samsung.png",
    alt: "IT-школа Samsung",
    name: "IT-школа Samsung",
    key: "it_school",
    weight: 1,
  },
  {
    src: "./img/partners/yandex.jpg",
    alt: "Яндекс.Лицей",
    name: "Яндекс.Лицей",
    key: "yandex_lyceum",
    weight: 1,
  },
  {
    src: "./img/partners/1C.jpg",
    alt: "Фирма 1С",
    name: "Фирма 1С",
    key: "1c",
    weight: 1,
  },
  {
    src: "./img/partners/croc.jpg",
    alt: "КРОК",
    name: "КРОК",
    key: "krok",
    weight: 2,
  },
  {
    src: "./img/partners/astra.jpg",
    alt: "Группа Астра",
    name: "Группа Астра",
    key: "astra",
    weight: 3,
  },
  {
    src: "./img/partners/sibur.png",
    alt: "Сибур",
    name: "Сибур",
    key: "sibur",
    weight: 1,
  },
  {
    src: "./img/partners/generium.png",
    alt: "Генериум",
    name: "Генериум",
    key: "generium",
    weight: 1,
  },
  {
    src: "./img/partners/rosel.png",
    alt: "Росэлектроника",
    name: "Росэлектроника",
    key: "roselectronic",
    weight: 1,
  },
  {
    src: "./img/partners/ascon.jpg",
    alt: "Аскон",
    name: "Аскон",
    key: "ascon",
    weight: 2,
  },
  {
    src: "./img/partners/roscosmos.jpg",
    alt: "Роскосмос",
    name: "Роскосмос",
    key: "rosspace",
    weight: 2,
  },
  {
    src: "./img/partners/rosreestr.png",
    alt: "Росреестр",
    name: "Росреестр",
    key: "rosrosreestr",
    weight: 3,
  },
  {
    src: "./img/partners/solar.jpg",
    alt: "Ростелеком Солар",
    name: "Ростелеком Солар",
    key: "solar",
    weight: 3,
  },
  {
    src: "./img/partners/eremex.jpg",
    alt: "Эремекс",
    name: "Эремекс",
    key: "eremex",
    weight: 2,
  },
  {
    src: "./img/partners/kurchatov_institute.png",
    alt: "Курчатовский институт",
    name: "Курчатовский институт",
    key: "kurchatov_institute",
    weight: 1,
  },
  {
    src: "./img/partners/uchim_znayem.png",
    alt: "УчимЗнаем",
    name: "УчимЗнаем",
    key: "uchim_znayem",
    weight: 3,
  },
  {
    src: "./img/partners/cyberproect.png",
    alt: "Киберпротект",
    name: "Киберпротект",
    key: "cyberprotect",
    weight: 2,
  },
  {
    src: "./img/partners/rtk.png",
    alt: "ЦНИИ РТК",
    name: "ЦНИИ РТК",
    key: "cnii_rtk",
    weight: 2,
  },
  {
    src: "./img/partners/rwb_logo.jpg",
    alt: "Wildberries &&nbsp;Russ",
    name: "Wildberries &&nbsp;Russ",
    key: "wildberries_russ",
    weight: 1,
  },
  {
    src: "./img/partners/goin.png",
    alt: "ФГБУ «ГОИН»",
    name: "ФГБУ «ГОИН»",
    key: "fgbu_goin",
    weight: 2,
  },
];

const partnersDescriptions = {
  rostec: "Госкорпорация, развивающая высокотехнологичные отрасли в России.",
  "1c": "Экосистема ИТ-решений для бизнеса, образования и учёта.",
  krok: "Крупный ИТ-интегратор и поставщик облачных платформ.",
  astra: "Российский разработчик системы Astra Linux.",
  rosatom: "Госкорпорация по атомной энергии, лидер инноваций.",
  yandex_lyceum: "Проект Яндекса для обучения школьников программированию.",
  it_school: "Образовательная инициатива Samsung для ИТ-обучения.",
  solar: "Эксперт в кибербезопасности и цифровой защите.",
  rostelecom: "Национальный оператор связи, интернет и цифровые платформы.",
  uchim_znayem:
    "Проект госпитальных школ для детей, находящихся на длительном лечении.",
  cyberprotect:
    "Российский разработчик систем резервного копирования и кибербезопасности.",
  cnii_rtk: "Центральный НИИ робототехники и технической кибернетики.",
  wildberries_russ:
    "Объединённая компания Wildberries и Russ — онлайн-ритейл и логистика.",
};

// Горизонтальная бесконечная прокрутка
let partnersRafId = null;
let partnersOffset = 0;
const partnersSpeed = 40;

function buildPartnerCells(partners) {
  const frag = document.createDocumentFragment();
  partners.forEach((partner) => {
    const cell = document.createElement("div");
    cell.className = "partner-cell";

    if (partner) {
      cell.setAttribute("data-partner", partner.key);
      cell.innerHTML = `
        <img src="${partner.src}" alt="${partner.alt}">
        <div class="partner-name">${partner.name}</div>
      `;
    } else {
      cell.classList.add("empty-cell");
      cell.innerHTML = `
        <div class="empty-placeholder"></div>
        <div class="partner-name" style="visibility: hidden;">Пусто</div>
      `;
    }
    frag.appendChild(cell);
  });
  return frag;
}
function sortPartnersByWeight(list) {
  // Стабильная сортировка: сначала по weight (1 → 3), при равенстве — исходный порядок.
  return [...list].sort((a, b) => (a.weight ?? 99) - (b.weight ?? 99));
}

function renderPartnersSlider() {
  const track = document.getElementById("partnersTrack");
  if (!track) return;

  stopPartnersSlider();
  track.innerHTML = "";

  const sortedPartners = sortPartnersByWeight(partnersAll);
  if (!sortedPartners.length) return;

  track.appendChild(buildPartnerCells(sortedPartners));
  track.appendChild(buildPartnerCells(sortedPartners));

  partnersOffset = 0;
  track.style.transform = "translateX(0)";

  bindModals();
  startPartnersSlider();
}

function startPartnersSlider() {
  stopPartnersSlider();

  const track = document.getElementById("partnersTrack");
  if (!track) return;

  let lastTime = null;
  const getSetWidth = () => track.scrollWidth / 2;

  const step = (time) => {
    if (lastTime == null) lastTime = time;
    const dt = (time - lastTime) / 1000;
    lastTime = time;

    partnersOffset += partnersSpeed * dt;

    const setWidth = getSetWidth();
    if (setWidth > 0 && partnersOffset >= setWidth) {
      partnersOffset -= setWidth;
    }

    track.style.transform = `translateX(-${partnersOffset}px)`;
    partnersRafId = requestAnimationFrame(step);
  };

  partnersRafId = requestAnimationFrame(step);
}

function stopPartnersSlider() {
  if (partnersRafId) {
    cancelAnimationFrame(partnersRafId);
    partnersRafId = null;
  }
}

function bindModals() {
  document.querySelectorAll(".partner-cell[data-partner]").forEach((el) => {
    el.onclick = null;
    el.onclick = () => {
      const key = el.getAttribute("data-partner");
      const partner = partnersAll.find((p) => p.key === key);
      if (partner) {
        document.getElementById("modal-title").textContent = partner.name;
        document.getElementById("modal-text").textContent =
          partnersDescriptions[key] || "Нет описания.";
        document.getElementById("modal-bg").style.display = "flex";
      }
    };
  });
}

document.getElementById("modal-close").onclick = () => {
  document.getElementById("modal-bg").style.display = "none";
};
document.getElementById("modal-bg").onclick = (e) => {
  if (e.target.id === "modal-bg") {
    document.getElementById("modal-bg").style.display = "none";
  }
};

// Дата и время
function leading0(n) {
  return n < 10 ? "0" + n : n;
}

function getRuWeekdayFull(d) {
  return [
    "воскресенье",
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота",
  ][d.getDay()];
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatRuDate(d) {
  const formatter = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  });
  const parts = formatter.formatToParts(d);
  const dayPart = parts.find((p) => p.type === "day")?.value || "";
  const monthPart = parts.find((p) => p.type === "month")?.value || "";
  return `${dayPart} ${monthPart}`;
}

function updateDateTime() {
  const now = new Date();
  const timeEl = document.getElementById("time");
  const weekdayEl = document.getElementById("weekdayText");
  const dateEl = document.getElementById("fulldate");

  if (timeEl)
    timeEl.textContent = `${leading0(now.getHours())}:${leading0(
      now.getMinutes(),
    )}`;
  if (weekdayEl) weekdayEl.textContent = capitalizeFirst(getRuWeekdayFull(now));
  if (dateEl) dateEl.textContent = formatRuDate(now);

  setTimeout(syncHeaderBlocks, 50);
}

// Погода (Open-Meteo)
const WEATHER_LATITUDE = 55.66;
const WEATHER_LONGITUDE = 37.47;
const WEATHER_TIMEZONE = "Europe/Moscow";

const OPEN_METEO_URL =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${WEATHER_LATITUDE}` +
  `&longitude=${WEATHER_LONGITUDE}` +
  `&hourly=temperature_2m,weather_code,precipitation,surface_pressure,wind_speed_10m,dew_point_2m,apparent_temperature,cloud_cover,relative_humidity_2m` +
  `&daily=sunrise,sunset` +
  `&timezone=${encodeURIComponent(WEATHER_TIMEZONE)}` +
  `&wind_speed_unit=ms`;

function getMoscowHourString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: WEATHER_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );

  return `${values.year}-${values.month}-${values.day}T${values.hour}:00`;
}

function getWeatherType(weatherCode, cloudCover = 0) {
  if (weatherCode === 0) {
    return cloudCover >= 20 ? "cloudy" : "sunny";
  }
  if ([1, 2, 3].includes(weatherCode)) return "cloudy";
  if ([45, 48].includes(weatherCode)) return "fog";
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)
  ) {
    return "rain";
  }
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return "snow";
  if ([95, 96, 99].includes(weatherCode)) return "thunderstorm";
  return "default";
}

function updateWeatherIcon(weatherType) {
  const weatherIcon = document.querySelector(".weather-icon img");
  if (!weatherIcon) return;

  const iconMap = {
    sunny: "weather-sunny.png",
    cloudy: "weather-cloudy.png",
    rain: "weather-rain.png",
    thunderstorm: "weather-thunderstorm.png",
    snow: "weather-snow.png",
    fog: "weather-fog.png",
    default: "weather-icon.png",
  };

  const iconFile = iconMap[weatherType] || "weather-icon.png";
  weatherIcon.src = `./img/${iconFile}`;
  weatherIcon.alt = `Иконка погоды: ${weatherType}`;
}

function setWeatherText(id, value, fallback = "--") {
  const element = document.getElementById(id);
  if (element) element.textContent = value ?? fallback;
}

function formatTemperature(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "--";
  const rounded = Math.round(value);
  return `${rounded > 0 ? "+" : ""}${rounded}°`;
}

function formatPressure(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "--";
  return `${Math.round(value * 0.750062)} мм рт. ст.`;
}

function formatMoscowTime(value) {
  if (!value) return "--:--";
  const timePart = value.split("T")[1];
  return timePart ? timePart.slice(0, 5) : "--:--";
}

function fetchWeather() {
  fetch(OPEN_METEO_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Open-Meteo вернул HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (!data.hourly || !Array.isArray(data.hourly.time)) {
        throw new Error("В ответе Open-Meteo отсутствуют часовые данные");
      }

      const hourly = data.hourly;
      const targetTime = getMoscowHourString();
      let hourIndex = hourly.time.indexOf(targetTime);

      if (hourIndex === -1) {
        const now = new Date();
        const targetTimestamp = now.getTime();
        let minDifference = Infinity;

        hourly.time.forEach((time, index) => {
          const [datePart, timePart] = time.split("T");
          const [year, month, day] = datePart.split("-").map(Number);
          const [hour, minute] = timePart.split(":").map(Number);

          const candidate = new Date(
            `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(
              2,
              "0",
            )}T${String(hour).padStart(
              2,
              "0",
            )}:${String(minute).padStart(2, "0")}:00+03:00`,
          );

          const difference = Math.abs(candidate.getTime() - targetTimestamp);
          if (difference < minDifference) {
            minDifference = difference;
            hourIndex = index;
          }
        });
      }

      if (hourIndex < 0) {
        throw new Error("Не удалось определить текущий час в прогнозе");
      }

      const valueAt = (key) => hourly[key]?.[hourIndex];

      const temperature = valueAt("temperature_2m");
      const apparentTemperature = valueAt("apparent_temperature");
      const windSpeed = valueAt("wind_speed_10m");
      const pressure = valueAt("surface_pressure");
      const humidity = valueAt("relative_humidity_2m");
      const weatherCode = valueAt("weather_code");
      const cloudCover = valueAt("cloud_cover");

      setWeatherText("weather-temp", formatTemperature(temperature));
      setWeatherText(
        "weather-feel",
        apparentTemperature !== null && apparentTemperature !== undefined
          ? `по ощущениям ${formatTemperature(apparentTemperature)}`
          : "",
        "",
      );
      setWeatherText(
        "weather-wind",
        windSpeed !== null && windSpeed !== undefined
          ? `${Math.round(windSpeed * 10) / 10} м/с`
          : "--",
      );
      setWeatherText("weather-pressure", formatPressure(pressure));
      setWeatherText(
        "weather-humidity",
        humidity !== null && humidity !== undefined
          ? `${Math.round(humidity)}%`
          : "--",
      );

      const sunrise = data.daily?.sunrise?.[0];
      const sunset = data.daily?.sunset?.[0];
      setWeatherText("sunrise", formatMoscowTime(sunrise));
      setWeatherText("sunset", formatMoscowTime(sunset));

      updateWeatherIcon(getWeatherType(weatherCode, cloudCover));
    })
    .catch((error) => {
      console.error("Ошибка при получении погоды (Open-Meteo):", error);
      setWeatherText("weather-temp", "--");
      setWeatherText("weather-feel", "", "");
      setWeatherText("weather-wind", "--");
      setWeatherText("weather-pressure", "--");
      setWeatherText("weather-humidity", "--");
      setWeatherText("sunrise", "--:--");
      setWeatherText("sunset", "--:--");
      updateWeatherIcon("default");
    });
}

// Инициализация
document.addEventListener("DOMContentLoaded", function () {
  renderPartnersSlider();

  const slider = document.getElementById("partnersSlider");
  if (slider) {
    slider.addEventListener("mouseenter", stopPartnersSlider);
    slider.addEventListener("mouseleave", startPartnersSlider);
  }

  updateDateTime();
  syncHeaderBlocks();
  fetchWeather();

  setInterval(updateDateTime, 1000);
  setInterval(fetchWeather, 600000);
});
