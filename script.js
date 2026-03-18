const STORAGE_KEY = "nigst-course-calendar-v1";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const seedCourses = [
  { id: crypto.randomUUID(), name: "Cyber Security - Essentials", courseNumber: "210", category: "Refresher", mode: "Offline", startDate: "2026-04-06", duration: "3 Days", capacity: 20, fee: "", status: "Confirmed", officers: ["Lt. Priya Menon"], notes: "Part of refresher courses for 2026-27 training cycle." },
  { id: crypto.randomUUID(), name: "ETS Survey for Boundary Work", courseNumber: "680", category: "Short-Term", mode: "Offline", startDate: "2026-04-20", duration: "2 Weeks", capacity: 20, fee: "25000", status: "Confirmed", officers: ["Capt. Anil Verma", "Ms. S. Radhika"], notes: "Boundary work focused field training." },
  { id: crypto.randomUUID(), name: "Cloud Technology - Essentials", courseNumber: "260", category: "Refresher", mode: "Offline", startDate: "2026-04-22", duration: "3 Days", capacity: 20, fee: "", status: "Planned", officers: ["Mr. D. Shankar"], notes: "First 2026 delivery from the annual calendar." },
  { id: crypto.randomUUID(), name: "Drone Surveying and Mapping", courseNumber: "461", category: "Refresher", mode: "Offline", startDate: "2026-04-27", duration: "5 Days", capacity: 20, fee: "", status: "Confirmed", officers: ["Sqn. Ldr. A. Joseph"], notes: "Hands-on mapping practice." },
  { id: crypto.randomUUID(), name: "Open-source GIS Tools & Solutions - Introduction", courseNumber: "352", category: "Refresher", mode: "Offline", startDate: "2026-05-04", duration: "5 Days", capacity: 20, fee: "6000", status: "Confirmed", officers: ["Ms. Kavya Nair"], notes: "Introductory GIS tools course." },
  { id: crypto.randomUUID(), name: "AI / ML & Geo-AI - Essentials", courseNumber: "250", category: "Refresher", mode: "Offline", startDate: "2026-05-05", duration: "3 Days", capacity: 20, fee: "", status: "Planned", officers: ["Dr. N. Venkatesh"], notes: "One of multiple planned runs across the year." },
  { id: crypto.randomUUID(), name: "Training Programme for Capacity Building of MTS", courseNumber: "101", category: "Short-Term", mode: "Offline", startDate: "2026-05-25", duration: "2 Weeks", capacity: 20, fee: "", status: "Confirmed", officers: ["Mr. Arun Das"], notes: "Reserved internal training from the annual calendar." },
  { id: crypto.randomUUID(), name: "Geospatial Technologies & Policy Framework for National Development - ITEC", courseNumber: "1002", category: "Special", mode: "Offline", startDate: "2026-06-03", duration: "2 Weeks", capacity: 30, fee: "", status: "Confirmed", officers: ["Ms. Fatima Rahman", "Mr. Vivek Sharma"], notes: "Special course under ITEC." },
  { id: crypto.randomUUID(), name: "Geodetic Reference Frames", courseNumber: "642", category: "Refresher", mode: "Offline", startDate: "2026-06-01", duration: "5 Days", capacity: 20, fee: "3000", status: "Confirmed", officers: ["Dr. K. Subramanian"], notes: "Fee subject to GST as per annual note." },
  { id: crypto.randomUUID(), name: "Geoid Modelling - Fundamentals", courseNumber: "658", category: "Refresher", mode: "Offline", startDate: "2026-06-08", duration: "5 Days", capacity: 20, fee: "", status: "Planned", officers: ["Dr. K. Subramanian"], notes: "Refresher course." },
  { id: crypto.randomUUID(), name: "GPR Based Sub-surface Utility Mapping", courseNumber: "630", category: "Refresher", mode: "Offline", startDate: "2026-06-29", duration: "5 Days", capacity: 10, fee: "", status: "Planned", officers: ["Engr. Meera Pillai"], notes: "Smaller batch capacity." },
  { id: crypto.randomUUID(), name: "Terrestrial Laser Scanning (TLS) - Introduction", courseNumber: "451", category: "Refresher", mode: "Offline", startDate: "2026-06-29", duration: "5 Days", capacity: 10, fee: "", status: "Planned", officers: ["Engr. Meera Pillai"], notes: "Runs alongside other late-June technical training." },
  { id: crypto.randomUUID(), name: "Advanced Course on LiDAR", courseNumber: "750", category: "Advanced", mode: "Offline", startDate: "2026-07-06", duration: "20 Weeks", capacity: 10, fee: "182000", status: "Confirmed", officers: ["Col. R. Surya"], notes: "Long-duration advanced course." },
  { id: crypto.randomUUID(), name: "Advanced Course on Geodesy", courseNumber: "700", category: "Advanced", mode: "Offline", startDate: "2026-07-20", duration: "26 Weeks", capacity: 10, fee: "255000", status: "Confirmed", officers: ["Dr. Ishita Rao"], notes: "High-value advanced training." },
  { id: crypto.randomUUID(), name: "Amrut Tier I Decision Makers", courseNumber: "925", category: "Special", mode: "Offline", startDate: "2026-08-17", duration: "5 Days", capacity: 20, fee: "", status: "Planned", officers: ["Mr. R. Harish"], notes: "Special course under AMRUT." },
  { id: crypto.randomUUID(), name: "Amrut Tier II Middle-level Officials", courseNumber: "926", category: "Special", mode: "Offline", startDate: "2026-09-01", duration: "2 Weeks", capacity: 20, fee: "", status: "Planned", officers: ["Mr. R. Harish"], notes: "Follow-on AMRUT programme." },
  { id: crypto.randomUUID(), name: "3D Model Generation", courseNumber: "449", category: "Short-Term", mode: "Offline", startDate: "2026-10-05", duration: "2 Weeks", capacity: 20, fee: "", status: "Planned", officers: ["Ms. Preethi Thomas"], notes: "Scheduled in October." },
  { id: crypto.randomUUID(), name: "NATMO GIS", courseNumber: "910", category: "Special", mode: "Offline", startDate: "2026-10-05", duration: "2 Weeks", capacity: 20, fee: "", status: "Planned", officers: ["Mr. Manoj Gupta"], notes: "Demand-driven special course." },
  { id: crypto.randomUUID(), name: "Tidal Measurements: Data Capture and Analysis", courseNumber: "675", category: "Refresher", mode: "Offline", startDate: "2026-11-09", duration: "3 Days", capacity: 20, fee: "", status: "Planned", officers: ["Cmdr. Harini Bose"], notes: "Hydrographic data workshop." },
  { id: crypto.randomUUID(), name: "Field Astronomy with Indian Knowledge System (IKS)", courseNumber: "650", category: "Short-Term", mode: "Offline", startDate: "2027-01-04", duration: "2 Weeks", capacity: 20, fee: "29000", status: "Planned", officers: ["Prof. S. Krishnan"], notes: "Scheduled in the 2026-27 cycle." },
  { id: crypto.randomUUID(), name: "LiDAR Mapping for Practitioners", courseNumber: "468", category: "Short-Term", mode: "Offline", startDate: "2027-01-07", duration: "4 Weeks", capacity: 20, fee: "20000", status: "Planned", officers: ["Col. R. Surya"], notes: "Practitioner-focused LiDAR programme." },
  { id: crypto.randomUUID(), name: "Surveying Engineer", courseNumber: "500", category: "Basic", mode: "Offline", startDate: "", duration: "52 Weeks", capacity: 30, fee: "758000", status: "Draft", officers: ["To be assigned"], notes: "Start date marked TBD in annual calendar." },
  { id: crypto.randomUUID(), name: "Surveying Supervisor", courseNumber: "400", category: "Basic", mode: "Offline", startDate: "", duration: "52 Weeks", capacity: 20, fee: "754000", status: "Draft", officers: ["To be assigned"], notes: "Start date marked TBD in annual calendar." },
  { id: crypto.randomUUID(), name: "Induction Course - Officer Surveyors", courseNumber: "495", category: "Short-Term", mode: "Offline", startDate: "", duration: "4 Weeks", capacity: 20, fee: "", status: "Draft", officers: ["To be assigned"], notes: "Reserved for Survey of India participants only." },
  { id: crypto.randomUUID(), name: "Orientation Programme for Faculty", courseNumber: "FDP-1", category: "Faculty Development", mode: "Offline", startDate: "", duration: "2 Days", capacity: 15, fee: "", status: "Draft", officers: ["Academic Cell"], notes: "Faculty development course with TBD date." }
];

const state = {
  courses: loadCourses(),
  selectedYear: 2026,
  selectedMonth: 0
};

const elements = {
  totalCourses: document.getElementById("totalCourses"),
  scheduledCourses: document.getElementById("scheduledCourses"),
  unscheduledCourses: document.getElementById("unscheduledCourses"),
  totalOfficers: document.getElementById("totalOfficers"),
  calendarTitle: document.getElementById("calendarTitle"),
  detailsTitle: document.getElementById("detailsTitle"),
  calendarGrid: document.getElementById("calendarGrid"),
  selectedMonthCourses: document.getElementById("selectedMonthCourses"),
  unscheduledList: document.getElementById("unscheduledList"),
  yearSelect: document.getElementById("yearSelect"),
  courseModal: document.getElementById("courseModal"),
  modalTitle: document.getElementById("modalTitle"),
  courseForm: document.getElementById("courseForm"),
  courseCardTemplate: document.getElementById("courseCardTemplate"),
  addCourseButton: document.getElementById("addCourseButton"),
  closeModalButton: document.getElementById("closeModalButton"),
  cancelButton: document.getElementById("cancelButton"),
  resetButton: document.getElementById("resetButton")
};

initialize();

function initialize() {
  ensureYearSelection();
  bindEvents();
  render();
}

function loadCourses() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedCourses));
    return structuredClone(seedCourses);
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : structuredClone(seedCourses);
  } catch {
    return structuredClone(seedCourses);
  }
}

function persistCourses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.courses));
}

function getAvailableYears() {
  const years = new Set([state.selectedYear]);
  state.courses.forEach((course) => {
    if (course.startDate) {
      years.add(new Date(course.startDate).getFullYear());
    }
  });
  return [...years].sort((a, b) => a - b);
}

function ensureYearSelection() {
  const years = getAvailableYears();
  if (!years.includes(state.selectedYear)) {
    state.selectedYear = years[0];
  }
}

function bindEvents() {
  elements.yearSelect.addEventListener("change", (event) => {
    state.selectedYear = Number(event.target.value);
    render();
  });
  elements.addCourseButton.addEventListener("click", () => openModal());
  elements.closeModalButton.addEventListener("click", closeModal);
  elements.cancelButton.addEventListener("click", closeModal);
  elements.resetButton.addEventListener("click", resetSeedData);
  elements.courseForm.addEventListener("submit", handleFormSubmit);
  elements.courseModal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
      closeModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function render() {
  renderYearOptions();
  renderStats();
  renderCalendar();
  renderSelectedMonthCourses();
  renderUnscheduledCourses();
}

function renderYearOptions() {
  const years = getAvailableYears();
  ensureYearSelection();
  elements.yearSelect.innerHTML = years.map((year) => `<option value="${year}" ${year === state.selectedYear ? "selected" : ""}>${year}</option>`).join("");
  elements.calendarTitle.textContent = `Courses for ${state.selectedYear}`;
  elements.detailsTitle.textContent = `${MONTHS[state.selectedMonth]} Overview`;
}

function renderStats() {
  const scheduled = state.courses.filter((course) => course.startDate);
  const unscheduled = state.courses.filter((course) => !course.startDate);
  const officers = new Set(state.courses.flatMap((course) => course.officers || []).filter((officer) => officer && officer !== "To be assigned"));
  elements.totalCourses.textContent = String(state.courses.length);
  elements.scheduledCourses.textContent = String(scheduled.length);
  elements.unscheduledCourses.textContent = String(unscheduled.length);
  elements.totalOfficers.textContent = String(officers.size);
}

function renderCalendar() {
  const coursesForYear = state.courses.filter((course) => course.startDate && new Date(course.startDate).getFullYear() === state.selectedYear);
  elements.calendarGrid.innerHTML = "";

  MONTHS.forEach((month, index) => {
    const monthCourses = coursesForYear
      .filter((course) => new Date(course.startDate).getMonth() === index)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));

    const monthCard = document.createElement("article");
    monthCard.className = `month-card${state.selectedMonth === index ? " is-active" : ""}`;

    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", () => {
      state.selectedMonth = index;
      render();
    });

    button.innerHTML = `<div class="month-header"><strong>${month}</strong><span>${monthCourses.length} courses</span></div>`;

    if (monthCourses.length) {
      const wrap = document.createElement("div");
      wrap.className = "month-courses";
      monthCourses.slice(0, 4).forEach((course) => {
        const pill = document.createElement("div");
        pill.className = "month-pill";
        pill.innerHTML = `<span>${course.name}</span><small>${formatDateShort(course.startDate)}</small>`;
        wrap.append(pill);
      });
      button.append(wrap);
      if (monthCourses.length > 4) {
        const extra = document.createElement("p");
        extra.className = "month-empty";
        extra.textContent = `+${monthCourses.length - 4} more`;
        button.append(extra);
      }
    } else {
      const empty = document.createElement("p");
      empty.className = "month-empty";
      empty.textContent = "No scheduled courses yet.";
      button.append(empty);
    }

    monthCard.append(button);
    elements.calendarGrid.append(monthCard);
  });
}

function renderSelectedMonthCourses() {
  const courses = state.courses
    .filter((course) => course.startDate)
    .filter((course) => {
      const date = new Date(course.startDate);
      return date.getFullYear() === state.selectedYear && date.getMonth() === state.selectedMonth;
    })
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  elements.detailsTitle.textContent = `${MONTHS[state.selectedMonth]} Overview`;
  renderCourseList(elements.selectedMonthCourses, courses, "No courses are scheduled in this month yet.");
}

function renderUnscheduledCourses() {
  const unscheduled = state.courses.filter((course) => !course.startDate).sort((a, b) => a.name.localeCompare(b.name));
  renderCourseList(elements.unscheduledList, unscheduled, "Every course currently has a scheduled date.");
}

function renderCourseList(container, courses, emptyMessage) {
  container.innerHTML = "";
  if (!courses.length) {
    const empty = document.createElement("p");
    empty.className = "month-empty";
    empty.textContent = emptyMessage;
    container.append(empty);
    return;
  }

  courses.forEach((course) => {
    const fragment = elements.courseCardTemplate.content.cloneNode(true);
    fragment.querySelector(".course-title").textContent = course.name;
    fragment.querySelector(".course-meta").textContent = buildMeta(course);
    fragment.querySelector(".status-pill").textContent = course.status || "Planned";
    fragment.querySelector(".course-officers").textContent = `Course officers: ${formatOfficers(course.officers)}`;

    const notes = fragment.querySelector(".course-notes");
    if (course.notes) {
      notes.textContent = course.notes;
    } else {
      notes.remove();
    }

    const chipRow = fragment.querySelector(".chip-row");
    buildChips(course).forEach((label) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = label;
      chipRow.append(chip);
    });

    fragment.querySelector(".edit-button").addEventListener("click", () => openModal(course));
    fragment.querySelector(".delete-button").addEventListener("click", () => deleteCourse(course.id));
    container.append(fragment);
  });
}

function buildMeta(course) {
  return [
    course.courseNumber ? `Course No. ${course.courseNumber}` : "",
    course.startDate ? formatDateLong(course.startDate) : "Date TBD",
    course.duration || "",
    course.mode || ""
  ].filter(Boolean).join(" • ");
}

function buildChips(course) {
  return [
    course.category,
    course.capacity ? `${course.capacity} seats` : "",
    course.fee ? `INR ${Number(course.fee).toLocaleString("en-IN")}` : "Fee on request"
  ].filter(Boolean);
}

function formatOfficers(officers = []) {
  return officers.length ? officers.join(", ") : "Not assigned";
}

function openModal(course = null) {
  elements.courseForm.reset();
  document.getElementById("courseId").value = course?.id || "";
  document.getElementById("courseName").value = course?.name || "";
  document.getElementById("courseNumber").value = course?.courseNumber || "";
  document.getElementById("courseCategory").value = course?.category || "Basic";
  document.getElementById("courseMode").value = course?.mode || "Offline";
  document.getElementById("courseStartDate").value = course?.startDate || "";
  document.getElementById("courseDuration").value = course?.duration || "";
  document.getElementById("courseCapacity").value = course?.capacity ?? "";
  document.getElementById("courseFee").value = course?.fee || "";
  document.getElementById("courseStatus").value = course?.status || "Planned";
  document.getElementById("courseOfficers").value = (course?.officers || []).join(", ");
  document.getElementById("courseNotes").value = course?.notes || "";
  elements.modalTitle.textContent = course ? "Edit course" : "Add course";
  elements.courseModal.classList.remove("hidden");
}

function closeModal() {
  elements.courseModal.classList.add("hidden");
}

function handleFormSubmit(event) {
  event.preventDefault();
  const course = {
    id: document.getElementById("courseId").value || crypto.randomUUID(),
    name: document.getElementById("courseName").value.trim(),
    courseNumber: document.getElementById("courseNumber").value.trim(),
    category: document.getElementById("courseCategory").value,
    mode: document.getElementById("courseMode").value,
    startDate: document.getElementById("courseStartDate").value,
    duration: document.getElementById("courseDuration").value.trim(),
    capacity: Number(document.getElementById("courseCapacity").value) || 0,
    fee: document.getElementById("courseFee").value.trim(),
    status: document.getElementById("courseStatus").value,
    officers: document.getElementById("courseOfficers").value.split(",").map((officer) => officer.trim()).filter(Boolean),
    notes: document.getElementById("courseNotes").value.trim()
  };

  const existingIndex = state.courses.findIndex((item) => item.id === course.id);
  if (existingIndex >= 0) {
    state.courses[existingIndex] = course;
  } else {
    state.courses.push(course);
  }

  if (course.startDate) {
    const date = new Date(course.startDate);
    state.selectedYear = date.getFullYear();
    state.selectedMonth = date.getMonth();
  }

  persistCourses();
  closeModal();
  render();
}

function deleteCourse(courseId) {
  const course = state.courses.find((item) => item.id === courseId);
  if (!window.confirm(`Delete "${course?.name || "this course"}"?`)) {
    return;
  }
  state.courses = state.courses.filter((item) => item.id !== courseId);
  persistCourses();
  ensureYearSelection();
  render();
}

function resetSeedData() {
  if (!window.confirm("Reset all saved changes and restore the original NIGST seed data?")) {
    return;
  }
  state.courses = structuredClone(seedCourses);
  persistCourses();
  state.selectedYear = 2026;
  state.selectedMonth = 0;
  render();
}

function formatDateShort(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function formatDateLong(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
