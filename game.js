
(() => {
	"use strict";

	const canvas = document.querySelector("#game-canvas");
	const ctx = canvas.getContext("2d");
	const W = canvas.width;
	const H = canvas.height;
	const fieldNames = ["NORTH POLE", "EAST POLE", "SOUTH POLE", "WEST POLE"];
	const fieldGlyphs = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ"];
	const fieldPoints = [
		{ x: 846, y: 112 }, { x: 890, y: 156 },
		{ x: 846, y: 200 }, { x: 802, y: 156 }
	];
	const mirrorPoints = [
		{ x: 255, y: 165 }, { x: 455, y: 246 },
		{ x: 691, y: 265 }, { x: 775, y: 143 }
	];
	const levelCatalog = [
		{
			name: "Manuscript Awakening", speed: 54, mirrorPuzzle: false,
			route: [
				{ x: 105, y: 470 }, { x: 105, y: 325 }, { x: 245, y: 325 },
				{ x: 330, y: 245 }, { x: 490, y: 245 }, { x: 570, y: 325 },
				{ x: 805, y: 325 }, { x: 870, y: 395 }, { x: 870, y: 475 }
			],
			seals: [{ at: .53, field: 0, sign: 1, enabled: true }],
			ink: []
		},
		{
			name: "Four-Pole Discovery", speed: 58, mirrorPuzzle: false,
			route: [
				{ x: 105, y: 458 }, { x: 105, y: 330 }, { x: 190, y: 265 },
				{ x: 285, y: 265 }, { x: 345, y: 185 }, { x: 450, y: 185 },
				{ x: 510, y: 285 }, { x: 605, y: 285 }, { x: 680, y: 205 },
				{ x: 785, y: 205 }, { x: 850, y: 290 }, { x: 850, y: 445 }
			],
			seals: [
				{ at: .13, field: 0, sign: 1, enabled: true },
				{ at: .31, field: 1, sign: -1, enabled: true },
				{ at: .50, field: 2, sign: 1, enabled: true },
				{ at: .70, field: 3, sign: -1, enabled: true }
			],
			ink: []
		},
		{
			name: "Mirror Rotation", speed: 60, mirrorPuzzle: true,
			route: [
				{ x: 90, y: 470 }, { x: 90, y: 350 }, { x: 190, y: 270 },
				{ x: 300, y: 270 }, { x: 355, y: 175 }, { x: 475, y: 175 },
				{ x: 535, y: 285 }, { x: 640, y: 285 }, { x: 710, y: 190 },
				{ x: 815, y: 190 }, { x: 870, y: 265 }, { x: 870, y: 465 }
			],
			seals: [
				{ at: .14, field: 0, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .33, field: 1, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .52, field: 2, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .72, field: 3, sign: 1, enabled: true, mirrorAngle: 45 }
			],
			ink: []
		},
		{
			name: "Ion Focusing", speed: 62, mirrorPuzzle: true,
			route: [
				{ x: 90, y: 480 }, { x: 90, y: 370 }, { x: 205, y: 370 },
				{ x: 205, y: 285 }, { x: 320, y: 285 }, { x: 320, y: 175 },
				{ x: 465, y: 175 }, { x: 465, y: 260 }, { x: 580, y: 260 },
				{ x: 580, y: 365 }, { x: 710, y: 365 }, { x: 710, y: 255 },
				{ x: 820, y: 255 }, { x: 875, y: 330 }, { x: 875, y: 475 }
			],
			seals: [
				{ at: .12, field: 0, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .29, field: 1, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .46, field: 0, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .63, field: 2, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .80, field: 3, sign: -1, enabled: true, mirrorAngle: 45 }
			],
			ink: []
		},
		{
			name: "Winding Tube Challenge", speed: 64, mirrorPuzzle: true,
			route: [
				{ x: 75, y: 475 }, { x: 75, y: 390 }, { x: 175, y: 390 },
				{ x: 175, y: 305 }, { x: 285, y: 305 }, { x: 285, y: 405 },
				{ x: 395, y: 405 }, { x: 395, y: 300 }, { x: 505, y: 300 },
				{ x: 505, y: 190 }, { x: 620, y: 190 }, { x: 620, y: 285 },
				{ x: 730, y: 285 }, { x: 730, y: 170 }, { x: 835, y: 170 },
				{ x: 885, y: 255 }, { x: 885, y: 475 }
			],
			seals: [
				{ at: .10, field: 0, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .25, field: 2, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .40, field: 1, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .55, field: 0, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .70, field: 3, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .84, field: 2, sign: -1, enabled: false, mirrorAngle: 90 }
			],
			ink: []
		},
		{
			name: "Fading Ink Challenge", speed: 66, mirrorPuzzle: true,
			route: [
				{ x: 85, y: 480 }, { x: 85, y: 350 }, { x: 175, y: 350 },
				{ x: 175, y: 235 }, { x: 285, y: 235 }, { x: 285, y: 335 },
				{ x: 395, y: 335 }, { x: 395, y: 190 }, { x: 510, y: 190 },
				{ x: 510, y: 300 }, { x: 620, y: 300 }, { x: 620, y: 405 },
				{ x: 725, y: 405 }, { x: 725, y: 255 }, { x: 825, y: 255 },
				{ x: 875, y: 330 }, { x: 875, y: 475 }
			],
			seals: [
				{ at: .10, field: 0, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .23, field: 1, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .36, field: 2, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .50, field: 3, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .64, field: 0, sign: -1, enabled: false, mirrorAngle: 90 },
				{ at: .77, field: 1, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .88, field: 2, sign: 1, enabled: false, mirrorAngle: 90 }
			],
			ink: [
				{ x: 395, y: 205, phase: 0.3 }, { x: 510, y: 315, phase: 1.8 },
				{ x: 620, y: 420, phase: 3.2 }, { x: 825, y: 270, phase: 5.1 }
			]
		},
		{
			name: "Ultimate Quadrupole", speed: 68, mirrorPuzzle: true, grand: true,
			route: [
				{ x: 65, y: 480 }, { x: 65, y: 385 }, { x: 160, y: 385 },
				{ x: 160, y: 275 }, { x: 255, y: 275 }, { x: 255, y: 375 },
				{ x: 355, y: 375 }, { x: 355, y: 245 }, { x: 455, y: 245 },
				{ x: 455, y: 145 }, { x: 560, y: 145 }, { x: 560, y: 245 },
				{ x: 660, y: 245 }, { x: 660, y: 355 }, { x: 755, y: 355 },
				{ x: 755, y: 225 }, { x: 845, y: 225 }, { x: 895, y: 300 },
				{ x: 895, y: 480 }
			],
			seals: [
				{ at: .09, field: 0, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .20, field: 1, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .31, field: 2, sign: 1, enabled: true, mirrorAngle: 45 },
				{ at: .42, field: 3, sign: -1, enabled: true, mirrorAngle: 45 },
				{ at: .54, field: 0, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .65, field: 1, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .76, field: 2, sign: 1, enabled: false, mirrorAngle: 90 },
				{ at: .87, field: 3, sign: 1, enabled: false, mirrorAngle: 90 }
			],
			ink: [
				{ x: 255, y: 290, phase: 0.2 }, { x: 455, y: 160, phase: 1.4 },
				{ x: 660, y: 370, phase: 2.7 }, { x: 755, y: 240, phase: 4.1 },
				{ x: 895, y: 370, phase: 5.3 }
			]
		}
	];

	function validateCampaign() {
		if (levelCatalog.length !== 7) throw new Error("The campaign must contain exactly seven levels.");
		if (new Set(levelCatalog.map((level) => JSON.stringify(level.route))).size !== 7) throw new Error("Every level must have a distinct route.");
		levelCatalog.forEach((level, index) => {
			if (level.route.length < 6 || level.seals.length < 1) throw new Error(`Level ${index + 1} is missing a route or seal.`);
			let previousSeal = 0;
			const powered = [false, false, false, false];
			const mirrorAngles = [0, 0, 0, 0];
			level.seals.forEach((seal) => {
				if (seal.at <= previousSeal || seal.at >= 1 || seal.field < 0 || seal.field > 3 || ![-1, 1].includes(seal.sign)) {
					throw new Error(`Level ${index + 1} has an invalid seal definition.`);
				}
				if (level.mirrorPuzzle && (!Number.isInteger(seal.mirrorAngle) || seal.mirrorAngle % 45 !== 0)) {
					throw new Error(`Level ${index + 1} has an invalid mirror target.`);
				}
				if (seal.mirrorAngle !== undefined) {
					const angleSteps = ((((seal.mirrorAngle - mirrorAngles[seal.field]) % 360) + 360) % 360) / 45;
					const requiredToggleParity = powered[seal.field] === seal.enabled ? 0 : 1;
					if (angleSteps % 2 !== requiredToggleParity) throw new Error(`Level ${index + 1} has an unreachable mirror target.`);
					mirrorAngles[seal.field] = seal.mirrorAngle;
				} else if (powered[seal.field] !== seal.enabled) {
					mirrorAngles[seal.field] = (mirrorAngles[seal.field] + 45) % 360;
				}
				powered[seal.field] = seal.enabled;
				previousSeal = seal.at;
			});
		});
		if (new Set(levelCatalog[1].seals.map((seal) => seal.field)).size !== 4) throw new Error("Level 2 must teach all four poles.");
		if (levelCatalog[5].ink.length < 3 || levelCatalog[6].ink.length < 4 || !levelCatalog[6].grand) throw new Error("Levels 6 and 7 must include ink and the final celebration.");
		if (new Set(levelCatalog[6].seals.map((seal) => seal.field)).size !== 4) throw new Error("The final level must use all four poles.");
	}
	validateCampaign();

	let activeLevelIndex = 0;
	let routeKnots = levelCatalog[activeLevelIndex].route;
	let checkpointFractions = levelCatalog[activeLevelIndex].seals.map((seal) => seal.at);
	let inkMarks = levelCatalog[activeLevelIndex].ink.map((mark) => ({ ...mark, lastHit: -Infinity }));
	const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII"];
	const progressStorageKey = "illuminatedQuadrupoleProgress";
	function readProgress() {
		try {
			const saved = JSON.parse(localStorage.getItem(progressStorageKey) || "{}");
			const completed = Array.isArray(saved.completed) ? saved.completed.filter((n) => Number.isInteger(n) && n >= 0 && n < levelCatalog.length) : [];
			const attempts = Array.from({ length: levelCatalog.length }, (_, index) => Math.max(0, Number(saved.attempts?.[index]) || 0));
			return { completed, unlocked: Math.max(0, Math.min(levelCatalog.length - 1, Number(saved.unlocked) || 0)), attempts };
		} catch {
			return { completed: [], unlocked: 0, attempts: Array(levelCatalog.length).fill(0) };
		}
	}
	const progress = readProgress();
	function readSettings() {
		try {
			const saved = JSON.parse(localStorage.getItem("illuminatedQuadrupoleSettings") || "{}");
			return { soundOn: saved.soundOn === true, effectsOn: saved.effectsOn !== false };
		} catch {
			return { soundOn: false, effectsOn: true };
		}
	}
	const settings = readSettings();

	const ui = {
		start: document.querySelector("#start-button"),
		startLabel: document.querySelector("#start-label"),
		pause: document.querySelector("#pause-button"),
		restart: document.querySelector("#restart-button"),
		status: document.querySelector("#status-message"),
		focusValue: document.querySelector("#focus-value"),
		focusBar: document.querySelector("#focus-bar"),
		folioValue: document.querySelector("#folio-value"),
		folioBar: document.querySelector("#folio-bar"),
		scoreValue: document.querySelector("#score-value"),
		scoreBar: document.querySelector("#score-bar"),
		attemptValue: document.querySelector("#attempt-value"),
		attemptBar: document.querySelector("#attempt-bar"),
		ionStatus: document.querySelector(".ion-status"),
		ionStatusValue: document.querySelector("#ion-status-value"),
		ionSpeed: document.querySelector("#ion-speed"),
		targetCard: document.querySelector("#target-card"),
		targetIndex: document.querySelector("#target-index"),
		targetSymbol: document.querySelector("#target-symbol"),
		targetName: document.querySelector("#target-name"),
		targetPolarity: document.querySelector("#target-polarity"),
		targetSign: document.querySelector("#target-sign"),
		targetMode: document.querySelector("#target-mode"),
		mirrorAngle: document.querySelector("#mirror-angle"),
		mirrorField: document.querySelector("#mirror-field"),
		canvasStage: document.querySelector("#canvas-stage"),
		soundButton: document.querySelector("#sound-button"),
		soundIcon: document.querySelector("#sound-icon"),
		titleScreen: document.querySelector("#title-screen"),
		menuHome: document.querySelector("#menu-home"),
		instructionsPanel: document.querySelector("#instructions-panel"),
		levelsPanel: document.querySelector("#levels-panel"),
		settingsPanel: document.querySelector("#settings-panel"),
		settingsSound: document.querySelector("#settings-sound"),
		settingsEffects: document.querySelector("#settings-effects"),
		levelList: document.querySelector("#levels-list"),
		levelsSummary: document.querySelector("#levels-summary"),
		victoryScreen: document.querySelector("#victory-screen"),
		victoryTitle: document.querySelector("#victory-title"),
		victoryCopy: document.querySelector("#victory-copy"),
		victoryCard: document.querySelector("#victory-card"),
		nextLevel: document.querySelector("#next-level-button"),
		replayLevel: document.querySelector("#replay-level-button"),
		victoryLevels: document.querySelector("#victory-levels-button"),
		helpScreen: document.querySelector("#help-screen"),
		helpButton: document.querySelector("#help-button"),
		helpClose: document.querySelector("#help-close-button"),
		hintButton: document.querySelector("#hint-button"),
		switches: [...document.querySelectorAll(".switch-button")],
		chargeSwitches: [...document.querySelectorAll(".switch-charge")]
	};

	const state = {
		mode: "ready",
		focus: 100,
		score: 0,
		stage: 0,
		distance: 0,
		mirrorAngles: [0, 0, 0, 0],
		mirrorDisplayAngles: [0, 0, 0, 0],
		fieldPulses: [0, 0, 0, 0],
		mirrorGlints: [0, 0, 0, 0],
		lastField: 0,
		signs: [1, 1, 1, 1],
		polesOn: [false, false, false, false],
		elapsed: 0,
		shake: 0,
		flash: 0,
		levelBanner: 0,
		transitionTimer: 0,
		collisionEffect: null,
		arrivalEffect: 0,
		parallax: { x: 0, y: 0, targetX: 0, targetY: 0 },
		collisionGrace: 0,
		trailClock: 0,
		ionSoundClock: 0,
		hudClock: 0,
		victoryShown: false,
		helpReturnMode: "running",
		messageUntil: 0,
		soundOn: settings.soundOn,
		effectsOn: settings.effectsOn,
		audio: null,
		particles: []
	};
	const ambientMotes = Array.from({ length: 38 }, (_, index) => ({
		x: (index * 271 + 67) % W,
		y: (index * 157 + 43) % H,
		radius: .7 + (index % 4) * .28,
		phase: index * 1.73,
		speed: .7 + (index % 5) * .22
	}));
	state.ion = { x: routeKnots[0].x, y: routeKnots[0].y, vx: 0, vy: 0, ax: 0, ay: 0, offset: 0, offsetVelocity: 0, offsetAcceleration: 0 };

	let route = createRoute();
	let routeLength = route.total;
	function activeLevel() { return levelCatalog[activeLevelIndex]; }

	function createRoute(knots = routeKnots) {
		const points = [];
		for (let i = 0; i < knots.length - 1; i += 1) {
			const p0 = knots[Math.max(0, i - 1)];
			const p1 = knots[i];
			const p2 = knots[i + 1];
			const p3 = knots[Math.min(knots.length - 1, i + 2)];
			for (let step = 0; step < 24; step += 1) {
				const t = step / 24;
				const t2 = t * t;
				const t3 = t2 * t;
				points.push({
					x: .5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
					y: .5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
				});
			}
		}
		points.push({ ...knots[knots.length - 1] });
		let total = 0;
		points[0].distance = 0;
		for (let i = 1; i < points.length; i += 1) {
			total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
			points[i].distance = total;
		}
		return { points, total };
	}

	function pointAt(distance) {
		const d = Math.max(0, Math.min(routeLength, distance));
		let low = 0;
		let high = route.points.length - 1;
		while (low < high) {
			const mid = (low + high) >> 1;
			if (route.points[mid].distance < d) low = mid + 1;
			else high = mid;
		}
		const b = route.points[low];
		const a = route.points[Math.max(0, low - 1)];
		const span = b.distance - a.distance || 1;
		const t = (d - a.distance) / span;
		return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
	}

	function targetDistance(index) {
		return checkpointFractions[index] * routeLength;
	}

	function configureLevel(index) {
		activeLevelIndex = Math.max(0, Math.min(levelCatalog.length - 1, index));
		const config = activeLevel();
		routeKnots = config.route;
		checkpointFractions = config.seals.map((seal) => seal.at);
		inkMarks = config.ink.map((mark) => ({ ...mark, lastHit: -Infinity }));
		route = createRoute(routeKnots);
		routeLength = route.total;
	}

	function persistProgress() {
		try { localStorage.setItem(progressStorageKey, JSON.stringify(progress)); } catch { /* Progress still works for this session if storage is unavailable. */ }
	}

	function saveCampaignProgress() {
		if (!progress.completed.includes(activeLevelIndex)) progress.completed.push(activeLevelIndex);
		progress.completed.sort((a, b) => a - b);
		progress.unlocked = Math.max(progress.unlocked, Math.min(levelCatalog.length - 1, activeLevelIndex + 1));
		persistProgress();
		renderLevelSelector();
	}

	function renderLevelSelector() {
		ui.levelList.replaceChildren();
		ui.levelsSummary.textContent = `${String(progress.unlocked + 1).padStart(2, "0")} / 07 CHAPTERS OPEN · ${String(progress.completed.length).padStart(2, "0")} COMPLETED`;
		const chapterSigils = ["✦", "⌘", "◇", "◉", "⌁", "✒", "✹"];
		levelCatalog.forEach((level, index) => {
			const unlocked = index <= progress.unlocked;
			const completed = progress.completed.includes(index);
			const button = document.createElement("button");
			button.type = "button";
			button.className = `level-choice level-card folio-${index + 1} ${unlocked ? "is-available" : "is-locked"}${completed ? " is-complete" : ""}`;
			button.dataset.level = String(index);
			button.disabled = !unlocked;
			button.setAttribute("aria-label", `Level ${index + 1}, ${level.name}, ${completed ? "completed" : unlocked ? "unlocked" : "locked"}`);

			const artwork = document.createElement("span");
			artwork.className = "level-art";
			const sigil = document.createElement("span");
			sigil.className = "level-sigil";
			sigil.textContent = chapterSigils[index];
			const artworkNumber = document.createElement("small");
			artworkNumber.className = "level-art-number";
			artworkNumber.textContent = romanNumerals[index];
			artwork.append(sigil, artworkNumber);
			const copy = document.createElement("span");
			copy.className = "level-copy";
			const eyebrow = document.createElement("small");
			eyebrow.className = "level-eyebrow";
			eyebrow.textContent = `CHAPTER ${String(index + 1).padStart(2, "0")}`;
			const title = document.createElement("strong");
			title.textContent = level.name;
			const status = document.createElement("small");
			status.className = "level-status";
			status.textContent = completed ? "FOLIO COMPLETE" : unlocked ? "READY TO EXPLORE" : "SEALED · COMPLETE PRIOR FOLIO";
			copy.append(eyebrow, title, status);
			const marker = document.createElement("span");
			marker.className = `level-marker ${completed ? "level-check" : unlocked ? "level-arrow" : "level-lock"}`;
			marker.textContent = completed ? "✓" : unlocked ? "↗" : "◇";
			button.append(artwork, copy, marker);
			ui.levelList.append(button);
		});
	}

	function syncSettings() {
		ui.settingsSound.textContent = state.soundOn ? "ON" : "OFF";
		ui.settingsSound.classList.toggle("is-enabled", state.soundOn);
		ui.settingsSound.setAttribute("aria-pressed", String(state.soundOn));
		ui.settingsEffects.textContent = state.effectsOn ? "ON" : "OFF";
		ui.settingsEffects.classList.toggle("is-enabled", state.effectsOn);
		ui.settingsEffects.setAttribute("aria-pressed", String(state.effectsOn));
		document.body.classList.toggle("effects-off", !state.effectsOn);
		ui.soundButton.setAttribute("aria-label", state.soundOn ? "Mute sound" : "Enable sound");
		ui.soundButton.title = state.soundOn ? "Mute sound" : "Enable sound";
		ui.soundIcon.innerHTML = state.soundOn
			? "<path d=\"M4 10v4h4l5 4V6l-5 4H4Z\"/><path d=\"M17 9a5 5 0 0 1 0 6M19.5 6.5a9 9 0 0 1 0 11\"/>"
			: "<path d=\"M4 10v4h4l5 4V6l-5 4H4Z\"/><path d=\"m17 9 5 6m0-6-5 6\"/>";
	}

	function saveSettings() {
		try { localStorage.setItem("illuminatedQuadrupoleSettings", JSON.stringify({ soundOn: state.soundOn, effectsOn: state.effectsOn })); } catch { /* Settings still apply for the current page. */ }
		syncSettings();
	}

	function setSoundEnabled(enabled) {
		state.soundOn = enabled;
		saveSettings();
		if (enabled) playTone(520, .1);
	}

	function showVictory() {
		if (state.victoryShown) return;
		state.victoryShown = true;
		saveCampaignProgress();
		const finalLevel = activeLevelIndex === levelCatalog.length - 1;
		ui.victoryTitle.textContent = finalLevel ? "The Ultimate Quadrupole" : activeLevel().name;
		ui.victoryCopy.textContent = finalLevel
			? "All four poles are aligned. The ion has reached the final destination and the manuscript shines complete."
			: `Folio ${romanNumerals[activeLevelIndex]} is complete. The next manuscript leaf is now unlocked.`;
		ui.victoryCard.classList.toggle("is-grand", Boolean(activeLevel().grand));
		ui.nextLevel.hidden = finalLevel;
		ui.victoryScreen.hidden = false;
		[659, 784, 988].forEach((frequency, index) => playTone(frequency, .22, .025, index * .12));
		if (activeLevel().grand) {
			for (let i = 0; i < 110; i += 1) {
				const x = Math.random() * W;
				const y = Math.random() * H;
				addParticles(x, y, 1, ["#d7ad55", "#e7d49e", "#7cbba7"][i % 3]);
			}
		}
	}

	function beginLevel(index) {
		configureLevel(index);
		resetGame();
		state.levelBanner = 2.35;
		progress.attempts[activeLevelIndex] += 1;
		persistProgress();
		state.mode = "running";
		setMessage(`Folio ${romanNumerals[activeLevelIndex]} · ${activeLevel().name}`);
		state.transitionTimer = .58;
		playTone(320, .1, .018);
		ui.titleScreen.hidden = true;
		ui.victoryScreen.hidden = true;
		ui.helpScreen.hidden = true;
		syncHud();
	}

	function setMessage(message, duration = 2.1) {
		ui.status.textContent = message;
		state.messageUntil = state.elapsed + duration;
	}

	function resetGame() {
		state.mode = "ready";
		state.focus = 100;
		state.score = 0;
		state.stage = 0;
		state.distance = 0;
		state.victoryShown = false;
		state.mirrorAngles = [0, 0, 0, 0];
		state.mirrorDisplayAngles = [0, 0, 0, 0];
		state.fieldPulses = [0, 0, 0, 0];
		state.mirrorGlints = [0, 0, 0, 0];
		state.lastField = 0;
		state.signs = [1, 1, 1, 1];
		state.polesOn = [false, false, false, false];
		state.ion = { x: routeKnots[0].x, y: routeKnots[0].y, vx: 0, vy: 0, ax: 0, ay: 0, offset: 0, offsetVelocity: 0, offsetAcceleration: 0 };
		state.elapsed = 0;
		state.shake = 0;
		state.flash = 0;
		state.levelBanner = 0;
		state.transitionTimer = 0;
		state.collisionEffect = null;
		state.arrivalEffect = 0;
		state.collisionGrace = 0;
		state.trailClock = 0;
		state.ionSoundClock = 0;
		state.hudClock = 0;
		state.particles = [];
		ui.victoryScreen.hidden = true;
		inkMarks.forEach((mark) => { mark.lastHit = -Infinity; });
		setMessage("Prepare the first field.", 99);
		syncHud();
	}

	function toggleField(index) {
		if (state.mode === "won" || state.mode === "lost") return;
		const wasAwaiting = state.mode === "awaiting";
		if (state.mode === "ready") state.mode = "running";
		const field = Number(index);
		if (!Number.isInteger(field) || field < 0 || field > 3) return;

		state.polesOn[field] = !state.polesOn[field];
		state.lastField = field;
		state.mirrorAngles[field] += 45;
		state.fieldPulses[field] = 1;
		state.mirrorGlints[field] = 1;
		state.flash = .18;
		addParticles(fieldPoints[field].x, fieldPoints[field].y, 7, "#c99d4e");
		addParticles(mirrorPoints[field].x, mirrorPoints[field].y, 9, "#4bb7aa");
		playTone(state.polesOn[field] ? 520 : 390, .08);
		playTone(760 + field * 55, .1, .018, .035);
		resolveAlignment(field);
		if (!wasAwaiting && state.mode === "running") {
			setMessage(`${fieldNames[field]} ${state.polesOn[field] ? "ON" : "OFF"} · MIRROR ${String(state.mirrorAngles[field] % 360).padStart(3, "0")}°`, 1.4);
		}
		syncHud();
	}

	function flipPoleCharge(index) {
		if (state.mode === "won" || state.mode === "lost") return;
		const wasAwaiting = state.mode === "awaiting";
		if (state.mode === "ready") state.mode = "running";
		const field = Number(index);
		if (!Number.isInteger(field) || field < 0 || field > 3) return;

		state.signs[field] *= -1;
		state.lastField = field;
		state.fieldPulses[field] = .7;
		state.flash = .12;
		addParticles(fieldPoints[field].x, fieldPoints[field].y, 5, "#779b8a");
		playTone(state.signs[field] < 0 ? 620 : 440, .08);
		resolveAlignment(field);
		if (!wasAwaiting && state.mode === "running") {
			setMessage(`${fieldNames[field]} ${state.signs[field] < 0 ? "NEGATIVE" : "POSITIVE"}`, 1.4);
		}
		syncHud();
	}

	function resolveAlignment(field) {
		if (state.mode !== "awaiting") return;
		const target = activeLevel().seals[state.stage];
		if (field !== target.field) {
			state.focus = Math.max(0, state.focus - 9);
			state.score = Math.max(0, state.score - 20);
			state.shake = .24;
			ui.targetCard.classList.remove("is-wrong");
			void ui.targetCard.offsetWidth;
			ui.targetCard.classList.add("is-wrong");
			setMessage("Wrong pole — focus is leaking.", 2.2);
			playTone(180, .16);
			if (state.focus <= 0) {
				state.mode = "lost";
				setMessage("The marginalia has consumed the folio. Restart to try again.", 99);
			}
			return;
		}

		const mirrorAngle = ((state.mirrorAngles[field] % 360) + 360) % 360;
		const mirrorAligned = target.mirrorAngle === undefined || mirrorAngle === target.mirrorAngle;
		if (state.signs[field] !== target.sign || state.polesOn[field] !== target.enabled || !mirrorAligned) {
			const charge = state.signs[field] < 0 ? "NEGATIVE" : "POSITIVE";
			const mirrorMessage = activeLevel().mirrorPuzzle ? ` · MIRROR ${String(mirrorAngle).padStart(3, "0")}°` : "";
			setMessage(`${fieldNames[field]} ${state.polesOn[field] ? "ON" : "OFF"}, ${charge}${mirrorMessage} · complete the seal`, 1.8);
			return;
		}

		state.stage += 1;
		state.score += 100;
		state.mode = "running";
		state.distance = targetDistance(state.stage - 1);
		state.flash = .65;
		addParticles(pointAt(state.distance).x, pointAt(state.distance).y, 25, "#d2a44e");
		playTone(680, .12);
		setMessage(state.stage === activeLevel().seals.length ? "All seals aligned — guide the ion to the destination." : "Alignment held. The ion continues.", 2.2);
	}

	function syncHud() {
		const focus = Math.round(state.focus);
		ui.focusValue.innerHTML = `${focus}<span>%</span>`;
		ui.focusBar.style.width = `${focus}%`;
		ui.focusBar.style.background = focus < 35 ? "var(--red)" : "var(--teal)";
		const seals = activeLevel().seals;
		const currentLevelProgress = state.mode === "won" ? 1 : state.stage / seals.length;
		ui.folioValue.innerHTML = `${String(activeLevelIndex + 1).padStart(2, "0")}<span> / 07</span>`;
		ui.folioBar.style.width = `${((progress.completed.length + (progress.completed.includes(activeLevelIndex) ? 0 : currentLevelProgress)) / levelCatalog.length) * 100}%`;
		const activeMirrorAngle = ((state.mirrorAngles[state.lastField] % 360) + 360) % 360;
		ui.mirrorAngle.textContent = `${String(activeMirrorAngle).padStart(3, "0")}°`;
		ui.mirrorField.textContent = `FIELD ${fieldGlyphs[state.lastField]}`;
		ui.scoreValue.textContent = state.score.toLocaleString();
		ui.scoreBar.style.width = `${Math.min(100, state.score / 1600 * 100)}%`;
		const attempts = progress.attempts[activeLevelIndex] || 0;
		ui.attemptValue.textContent = String(attempts);
		ui.attemptBar.style.width = `${Math.min(100, attempts * 12.5)}%`;

		ui.switches.forEach((button, index) => {
			const stateLabel = button.querySelector(".switch-state");
			const chargeLabel = ui.chargeSwitches[index];
			stateLabel.textContent = state.polesOn[index] ? "ON" : "OFF";
			stateLabel.classList.toggle("is-on", state.polesOn[index]);
			stateLabel.classList.toggle("is-off", !state.polesOn[index]);
			chargeLabel.textContent = state.signs[index] > 0 ? "+" : "−";
			chargeLabel.classList.toggle("negative", state.signs[index] < 0);
			chargeLabel.setAttribute("aria-pressed", String(state.signs[index] < 0));
			ui.chargeSwitches[index].setAttribute("aria-label", `Reverse ${fieldNames[index].toLowerCase()} polarity; currently ${state.signs[index] < 0 ? "negative" : "positive"}`);
			button.setAttribute("aria-pressed", String(state.polesOn[index]));
			button.setAttribute("aria-label", `Toggle ${fieldNames[index].toLowerCase()}, currently ${state.polesOn[index] ? "on" : "off"}, key ${index + 1}`);
			button.classList.toggle("is-on", state.polesOn[index]);
			button.classList.toggle("is-target", state.stage < seals.length && seals[state.stage].field === index);
		});

		const destination = state.stage >= seals.length;
		const target = destination ? null : seals[state.stage];
		ui.targetIndex.textContent = destination ? "FINAL GATE" : `SEAL ${String(state.stage + 1).padStart(2, "0")} / ${String(seals.length).padStart(2, "0")}`;
		ui.targetSymbol.textContent = destination ? "✦" : fieldGlyphs[target.field];
		ui.targetName.textContent = destination ? "FINAL DESTINATION" : fieldNames[target.field];
		ui.targetPolarity.textContent = destination ? "EXIT THE TUBE" : target.sign < 0 ? "NEGATIVE" : "POSITIVE";
		ui.targetSign.textContent = destination ? "↗" : target.sign < 0 ? "−" : "+";
		ui.targetMode.textContent = destination
			? "KEEP THE ION ON THE PATH"
			: `${target.enabled ? "POWER ON" : "POWER OFF"}${activeLevel().mirrorPuzzle ? ` · MIRROR ${String(target.mirrorAngle).padStart(3, "0")}°` : ""}`;
		ui.targetCard.classList.toggle("is-ready", state.mode === "awaiting");
		ui.canvasStage.textContent = destination ? `LEVEL ${String(activeLevelIndex + 1).padStart(2, "0")} · DESTINATION` : `LEVEL ${String(activeLevelIndex + 1).padStart(2, "0")} · SEAL ${String(state.stage + 1).padStart(2, "0")}`;

		const paused = state.mode === "paused";
		const started = state.mode === "running" || state.mode === "awaiting";
		ui.startLabel.textContent = state.mode === "won" ? "STUDY COMPLETE" : state.mode === "lost" ? "TRY AGAIN" : started ? "STUDY IN PROGRESS" : paused ? "RESUME STUDY" : "BEGIN STUDY";
		ui.start.disabled = started || state.mode === "won";
		ui.start.style.opacity = ui.start.disabled ? ".7" : "1";
		ui.pause.setAttribute("aria-label", paused ? "Resume game" : "Pause game");
		ui.pause.title = paused ? "Resume (P)" : "Pause (P)";
		syncIonReadout();
	}

	function syncIonReadout() {
		const seals = activeLevel().seals;
		let label = "CONTAINED";
		if (state.mode === "running") label = state.stage >= seals.length ? "TO DESTINATION" : "IN TRANSIT";
		else if (state.mode === "awaiting") label = "AT SEAL";
		else if (state.mode === "paused") label = "PAUSED";
		else if (state.mode === "lost") label = "FOCUS LOST";
		else if (state.mode === "won") label = "DESTINATION REACHED";
		ui.ionStatusValue.textContent = label;
		ui.ionSpeed.textContent = `${Math.round(Math.hypot(state.ion.vx, state.ion.vy))} PX/S`;
		ui.ionStatus.classList.toggle("is-moving", state.mode === "running");
		ui.ionStatus.classList.toggle("is-warning", state.mode === "lost" || state.focus < 30);
	}

	function togglePause() {
		if (state.mode === "running") {
			state.mode = "paused";
			setMessage("Study paused. Resume when ready.", 99);
		} else if (state.mode === "paused") {
			state.mode = state.stage < activeLevel().seals.length && state.distance >= targetDistance(state.stage) - .1 ? "awaiting" : "running";
			setMessage(state.mode === "awaiting" ? "At the seal — tune the indicated pole." : "The ion is in motion.", 1.8);
		}
		syncHud();
	}

	function startOrResume() {
		if (state.mode === "won" || state.mode === "lost") {
			beginLevel(activeLevelIndex);
			return;
		} else if (state.mode === "paused") {
			togglePause();
		} else if (state.mode === "ready") {
			state.mode = "running";
			setMessage("The ion is in motion. Watch the marginalia.");
		}
		syncHud();
	}

	function showHint() {
		const seals = activeLevel().seals;
		if (state.stage >= seals.length) {
			setMessage("Hint: all seals are aligned — keep the ion in the tube to reach the exit.", 4);
			return;
		}
		const seal = seals[state.stage];
		const charge = seal.sign < 0 ? "−" : "+";
		const mirror = activeLevel().mirrorPuzzle ? ` · MIRROR ${String(seal.mirrorAngle).padStart(3, "0")}°` : "";
		const inkTip = activeLevelIndex >= 5 ? " · steer away as ink fades dark" : "";
		setMessage(`Hint: ${fieldNames[seal.field]} ${seal.enabled ? "ON" : "OFF"} ${charge}${mirror}${inkTip}`, 4);
		ui.targetCard.classList.add("is-hinted");
		window.setTimeout(() => ui.targetCard.classList.remove("is-hinted"), 900);
	}

	function openHelp() {
		if (!ui.titleScreen.hidden || !ui.victoryScreen.hidden || !ui.helpScreen.hidden) return;
		state.helpReturnMode = state.mode;
		if (state.mode === "running") {
			state.mode = "paused";
			setMessage("Study paused — consult the field guide.", 99);
			syncHud();
		}
		ui.helpScreen.hidden = false;
	}

	function closeHelp() {
		if (ui.helpScreen.hidden) return;
		ui.helpScreen.hidden = true;
		if (state.helpReturnMode === "running" && state.mode === "paused") {
			state.mode = "running";
			setMessage("The ion is in motion.", 1.8);
		}
		syncHud();
	}

	function addParticles(x, y, count, color) {
		for (let i = 0; i < count; i += 1) {
			const angle = Math.random() * Math.PI * 2;
			const speed = 25 + Math.random() * 85;
			state.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: .45 + Math.random() * .5, maxLife: .95, color, size: 1 + Math.random() * 2.5 });
		}
	}

	function playTone(frequency, duration, volume = .035, delay = 0) {
		if (!state.soundOn) return;
		try {
			const AudioContext = window.AudioContext || window.webkitAudioContext;
			if (!AudioContext) return;
			state.audio ||= new AudioContext();
			const oscillator = state.audio.createOscillator();
			const gain = state.audio.createGain();
			oscillator.type = "sine";
			oscillator.frequency.value = frequency;
			const startAt = state.audio.currentTime + delay;
			gain.gain.setValueAtTime(volume, startAt);
			gain.gain.exponentialRampToValueAtTime(.001, startAt + duration);
			oscillator.connect(gain);
			gain.connect(state.audio.destination);
			oscillator.start(startAt);
			oscillator.stop(startAt + duration);
		} catch { /* Audio is an optional flourish; gameplay does not depend on it. */ }
	}

	function pathDistanceAtFraction(fraction) {
		return fraction * routeLength;
	}

	function inkPosition(mark, time) {
		const sway = Math.sin(time * .82 + mark.phase) * 12;
		const drift = Math.sin(time * .51 + mark.phase * 1.7) * 8;
		return { x: mark.x + sway, y: mark.y + drift, angle: time * .65 + mark.phase };
	}

	function inkOpacity(mark, time) {
		return .16 + .84 * (.5 + .5 * Math.sin(time * 1.35 + mark.phase));
	}

	function electricForceAt(x, y) {
		let forceX = 0;
		let forceY = 0;
		const influenceRadius = 340;
		for (let index = 0; index < fieldPoints.length; index += 1) {
			if (!state.polesOn[index]) continue;
			const dx = x - fieldPoints[index].x;
			const dy = y - fieldPoints[index].y;
			const distance = Math.max(12, Math.hypot(dx, dy));
			if (distance >= influenceRadius) continue;
			const falloff = 1 - distance / influenceRadius;
			const strength = state.signs[index] * 260 * falloff * falloff;
			forceX += (dx / distance) * strength;
			forceY += (dy / distance) * strength;
		}
		return { x: forceX, y: forceY };
	}

	function update(dt) {
		state.elapsed += dt;
		state.collisionGrace = Math.max(0, state.collisionGrace - dt);
		state.levelBanner = Math.max(0, state.levelBanner - dt);
		state.transitionTimer = Math.max(0, state.transitionTimer - dt);
		state.arrivalEffect = Math.max(0, state.arrivalEffect - dt * .34);
		state.fieldPulses = state.fieldPulses.map((pulse) => Math.max(0, pulse - dt * 1.65));
		state.mirrorGlints = state.mirrorGlints.map((glint) => Math.max(0, glint - dt * .85));
		if (state.collisionEffect) {
			state.collisionEffect.age += dt;
			if (state.collisionEffect.age > .9) state.collisionEffect = null;
		}
		ambientMotes.forEach((mote) => {
			mote.x += Math.cos(state.elapsed * .35 + mote.phase) * mote.speed * dt;
			mote.y += Math.sin(state.elapsed * .28 + mote.phase) * mote.speed * .45 * dt;
			if (mote.x < -4) mote.x = W + 4;
			if (mote.x > W + 4) mote.x = -4;
		});
		state.parallax.x += (state.parallax.targetX - state.parallax.x) * Math.min(1, dt * 2.4);
		state.parallax.y += (state.parallax.targetY - state.parallax.y) * Math.min(1, dt * 2.4);
		const routePoint = pointAt(state.distance);
		const nextRoutePoint = pointAt(Math.min(routeLength, state.distance + 8));
		const tangentLength = Math.hypot(nextRoutePoint.x - routePoint.x, nextRoutePoint.y - routePoint.y) || 1;
		const tangentX = (nextRoutePoint.x - routePoint.x) / tangentLength;
		const tangentY = (nextRoutePoint.y - routePoint.y) / tangentLength;
		const normalX = -tangentY;
		const normalY = tangentX;
		const moving = state.mode === "running";
		const centerX = routePoint.x + normalX * state.ion.offset;
		const centerY = routePoint.y + normalY * state.ion.offset;
		const electricForce = moving ? electricForceAt(centerX, centerY) : { x: 0, y: 0 };
		const tangentForce = electricForce.x * tangentX + electricForce.y * tangentY;
		const normalForce = electricForce.x * normalX + electricForce.y * normalY;
		const tangentSpeed = state.ion.vx * tangentX + state.ion.vy * tangentY;
		const desiredSpeed = moving ? Math.max(42, Math.min(78, activeLevel().speed + tangentForce * .2)) : 0;
		const tangentAcceleration = (desiredSpeed - tangentSpeed) * 7 + tangentForce * .15;
		const lateralAcceleration = normalForce * .25 - state.ion.offsetVelocity * 3.5 - state.ion.offset * 1.3;
		let nextTangentSpeed = Math.max(0, tangentSpeed + tangentAcceleration * dt);
		state.ion.offsetAcceleration = lateralAcceleration;
		state.ion.offsetVelocity += lateralAcceleration * dt;
		state.ion.offset += state.ion.offsetVelocity * dt;
		const tubeClearance = 7.5;
		if (state.ion.offset > tubeClearance || state.ion.offset < -tubeClearance) {
			state.ion.offset = Math.max(-tubeClearance, Math.min(tubeClearance, state.ion.offset));
			state.ion.offsetVelocity = 0;
		}
		state.ion.ax = tangentX * tangentAcceleration + normalX * lateralAcceleration;
		state.ion.ay = tangentY * tangentAcceleration + normalY * lateralAcceleration;
		state.ion.vx = tangentX * nextTangentSpeed + normalX * state.ion.offsetVelocity;
		state.ion.vy = tangentY * nextTangentSpeed + normalY * state.ion.offsetVelocity;

		state.mirrorDisplayAngles.forEach((angle, index) => {
			const remaining = state.mirrorAngles[index] - angle;
			state.mirrorDisplayAngles[index] = Math.abs(remaining) < .05 ? state.mirrorAngles[index] : angle + remaining * Math.min(1, dt * 10);
		});

		if (state.mode === "running") {
			const seals = activeLevel().seals;
			const nextStop = state.stage < seals.length ? targetDistance(state.stage) : routeLength;
			state.distance += nextTangentSpeed * dt;
			if (state.stage < seals.length && state.distance >= nextStop) {
				state.distance = nextStop;
				state.mode = "awaiting";
				setMessage("At the seal — tune the indicated pole.", 99);
				syncHud();
			} else if (state.distance >= routeLength) {
				state.distance = routeLength;
				state.mode = "won";
				state.arrivalEffect = 1;
				state.score += 250 + Math.round(state.focus * 4);
				setMessage(`Destination reached · ${activeLevel().name} complete.`, 99);
				syncHud();
				showVictory();
			}
		}
		const ionPosition = pointAt(state.distance);
		const ionNextPosition = pointAt(Math.min(routeLength, state.distance + 8));
		const ionTangentLength = Math.hypot(ionNextPosition.x - ionPosition.x, ionNextPosition.y - ionPosition.y) || 1;
		const ionNormalX = -(ionNextPosition.y - ionPosition.y) / ionTangentLength;
		const ionNormalY = (ionNextPosition.x - ionPosition.x) / ionTangentLength;
		state.ion.x = ionPosition.x + ionNormalX * state.ion.offset;
		state.ion.y = ionPosition.y + ionNormalY * state.ion.offset;
		state.hudClock += dt;
		if (state.hudClock >= .16) {
			syncIonReadout();
			state.hudClock = 0;
		}
		if (state.mode === "running") {
			state.trailClock += dt;
			state.ionSoundClock += dt;
			if (state.trailClock >= .1) {
				state.trailClock = 0;
				state.particles.push({
					x: state.ion.x - state.ion.vx * .12,
					y: state.ion.y - state.ion.vy * .12,
					vx: -state.ion.vx * .08 + (Math.random() - .5) * 8,
					vy: -state.ion.vy * .08 + (Math.random() - .5) * 8,
					life: .32, maxLife: .32, color: Math.random() > .36 ? "#60c8f2" : "#b59aff", size: 1 + Math.random() * 1.4
				});
			}
			if (state.ionSoundClock >= 1.8) {
				state.ionSoundClock = 0;
				playTone(235 + activeLevelIndex * 18, .055, .009);
			}
		}

		if (state.mode === "running") {
			inkMarks.forEach((mark) => {
				if (state.mode !== "running" || state.collisionGrace > 0) return;
				const ink = inkPosition(mark, state.elapsed);
				if (inkOpacity(mark, state.elapsed) > .55 && Math.hypot(state.ion.x - ink.x, state.ion.y - ink.y) < 16 && state.elapsed > mark.lastHit + 1.2) {
					mark.lastHit = state.elapsed;
					state.focus = Math.max(0, state.focus - 22);
					state.score = Math.max(0, state.score - 60);
					state.shake = .32;
					state.collisionEffect = { x: state.ion.x, y: state.ion.y, age: 0 };
					addParticles(state.ion.x, state.ion.y, 13, "#874d3e");
					state.distance = state.stage === 0 ? 0 : targetDistance(state.stage - 1);
					state.ion.offset = 0;
					state.ion.offsetVelocity = 0;
					state.ion.vx = 0;
					state.ion.vy = 0;
					state.collisionGrace = 1.6;
					setMessage("Fading ink struck — ion returned to the last seal.", 2.2);
					playTone(140, .22);
					if (state.focus <= 0) {
						state.mode = "lost";
						setMessage("The marginalia has consumed the folio. Restart to try again.", 99);
					}
					syncHud();
					return;
				}
			});
		}

		state.particles = state.particles.filter((particle) => {
			particle.life -= dt;
			particle.x += particle.vx * dt;
			particle.y += particle.vy * dt;
			particle.vx *= .985;
			particle.vy *= .985;
			return particle.life > 0;
		});
		state.shake = Math.max(0, state.shake - dt);
		state.flash = Math.max(0, state.flash - dt);
	}

	function drawPaper() {
		ctx.fillStyle = "#dfcf9e";
		ctx.fillRect(0, 0, W, H);
		const wash = ctx.createLinearGradient(0, 0, W, H);
		wash.addColorStop(0, "rgba(255,246,211,.31)");
		wash.addColorStop(.48, "rgba(101,151,134,.06)");
		wash.addColorStop(1, "rgba(92,62,34,.16)");
		ctx.fillStyle = wash;
		ctx.fillRect(0, 0, W, H);
		for (let i = 0; i < 145; i += 1) {
			const x = (i * 193.7 + 37) % W;
			const y = (i * 87.3 + 19) % H;
			ctx.fillStyle = i % 3 === 0 ? "rgba(111,88,51,.1)" : "rgba(255,255,255,.17)";
			ctx.fillRect(x, y, i % 4 === 0 ? 2 : 1, 1);
		}
		ctx.strokeStyle = "rgba(85,70,43,.27)";
		ctx.lineWidth = 1;
		ctx.strokeRect(17.5, 17.5, W - 35, H - 35);
		ctx.strokeStyle = "rgba(255,250,225,.58)";
		ctx.strokeRect(22.5, 22.5, W - 45, H - 45);
		drawCornerOrnaments();
	}

	function drawAtmosphere() {
		ctx.save();
		const lensGlow = ctx.createRadialGradient(846, 156, 12, 846, 156, 260);
		lensGlow.addColorStop(0, "rgba(63,159,230,.23)");
		lensGlow.addColorStop(.3, "rgba(112,91,204,.12)");
		lensGlow.addColorStop(1, "rgba(61,154,144,0)");
		ctx.fillStyle = lensGlow;
		ctx.fillRect(570, 0, 390, 430);
		const ion = state.ion;
		const ionGlow = ctx.createRadialGradient(ion.x, ion.y, 3, ion.x, ion.y, 78);
		ionGlow.addColorStop(0, "rgba(86,207,255,.25)");
		ionGlow.addColorStop(.34, "rgba(120,105,234,.13)");
		ionGlow.addColorStop(1, "rgba(72,153,227,0)");
		ctx.fillStyle = ionGlow;
		ctx.fillRect(ion.x - 78, ion.y - 78, 156, 156);
		ctx.restore();
	}

	function drawAmbientMotes() {
		if (!state.effectsOn) return;
		ctx.save();
		ctx.globalCompositeOperation = "screen";
		ambientMotes.forEach((mote, index) => {
			const shimmer = .22 + .48 * (.5 + .5 * Math.sin(state.elapsed * 1.8 + mote.phase));
			const depth = .3 + (index % 5) * .16;
			ctx.globalAlpha = shimmer;
			ctx.fillStyle = index % 7 === 0 ? "#a68cff" : index % 4 === 0 ? "#71c6ff" : "#e4be6c";
			ctx.shadowColor = ctx.fillStyle;
			ctx.shadowBlur = 7 + mote.radius * 3;
			ctx.beginPath(); ctx.arc(mote.x + state.parallax.x * depth, mote.y + state.parallax.y * depth, mote.radius, 0, Math.PI * 2); ctx.fill();
		});
		ctx.restore();
	}

	function drawFieldRibbons() {
		if (!state.effectsOn) return;
		const active = state.polesOn.map((isOn, index) => isOn ? index : -1).filter((index) => index >= 0);
		if (active.length === 0) return;
		const positiveActive = active.some((index) => state.signs[index] > 0);
		ctx.save();
		ctx.lineWidth = 1.15;
		ctx.setLineDash([4, 7]);
		ctx.lineDashOffset = -state.elapsed * 16;
		ctx.strokeStyle = positiveActive ? "rgba(66,179,248,.58)" : "rgba(159,119,244,.62)";
		for (let ring = 0; ring < 4; ring += 1) {
			ctx.globalAlpha = .38 - ring * .055;
			ctx.beginPath();
			ctx.ellipse(846, 156, 63 + ring * 22, 27 + ring * 12, Math.sin(state.elapsed * .18) * .06, 0, Math.PI * 2);
			ctx.stroke();
		}
		ctx.setLineDash([]);
		ctx.restore();
	}

	function drawEnergyConnections() {
		if (!state.effectsOn) return;
		const ion = state.ion;
		state.polesOn.forEach((enabled, index) => {
			if (!enabled) return;
			const pole = fieldPoints[index];
			const distance = Math.hypot(ion.x - pole.x, ion.y - pole.y);
			if (distance > 450) return;
			const dx = ion.x - pole.x;
			const dy = ion.y - pole.y;
			const bend = Math.sin(state.elapsed * 1.7 + index * 1.4) * 24;
			const controlX = pole.x + dx * .5 - dy * .12 + bend;
			const controlY = pole.y + dy * .5 + dx * .12 - bend;
			const tint = state.signs[index] > 0 ? "rgba(65,177,245," : "rgba(156,119,242,";
			const alpha = .08 + .32 * (1 - distance / 450);
			ctx.save();
			ctx.beginPath();
			ctx.moveTo(pole.x, pole.y);
			ctx.quadraticCurveTo(controlX, controlY, ion.x, ion.y);
			ctx.strokeStyle = `${tint}${alpha})`;
			ctx.lineWidth = 1 + state.fieldPulses[index] * 1.6;
			ctx.setLineDash([2, 8]);
			ctx.lineDashOffset = -state.elapsed * (28 + index * 4);
			ctx.shadowColor = state.signs[index] > 0 ? "#4bbaff" : "#a887ff";
			ctx.shadowBlur = 7;
			ctx.stroke();
			ctx.setLineDash([]);
			const t = (state.elapsed * .42 + index * .23) % 1;
			const inverse = 1 - t;
			const sparkX = inverse * inverse * pole.x + 2 * inverse * t * controlX + t * t * ion.x;
			const sparkY = inverse * inverse * pole.y + 2 * inverse * t * controlY + t * t * ion.y;
			ctx.globalAlpha = alpha + .2;
			ctx.fillStyle = state.signs[index] > 0 ? "#c2f0ff" : "#e2d5ff";
			ctx.beginPath(); ctx.arc(sparkX, sparkY, 1.7 + state.fieldPulses[index], 0, Math.PI * 2); ctx.fill();
			ctx.restore();
		});
	}

	function drawCollisionAndArrivalEffects() {
		if (state.collisionEffect) {
			const effect = state.collisionEffect;
			const progress = Math.min(1, effect.age / .9);
			ctx.save();
			ctx.globalAlpha = 1 - progress;
			ctx.strokeStyle = "#a7334c";
			ctx.shadowColor = "#ee5168";
			ctx.shadowBlur = 14;
			ctx.lineWidth = 2.5 * (1 - progress) + .4;
			[1, .68, .38].forEach((scale) => {
				ctx.beginPath();
				ctx.arc(effect.x, effect.y, 8 + progress * 50 * scale, state.elapsed * 2 + scale, state.elapsed * 2 + scale + Math.PI * 1.65);
				ctx.stroke();
			});
			ctx.restore();
		}
		if (state.arrivalEffect <= 0) return;
		const exit = routeKnots[routeKnots.length - 1];
		const progress = 1 - state.arrivalEffect;
		ctx.save();
		ctx.globalCompositeOperation = "screen";
		ctx.globalAlpha = state.arrivalEffect;
		for (let ring = 0; ring < 4; ring += 1) {
			const radius = 18 + ((progress * 150 + ring * 34) % 150);
			ctx.strokeStyle = ring % 2 ? "rgba(92,198,181,.86)" : "rgba(238,191,91,.9)";
			ctx.shadowColor = ctx.strokeStyle;
			ctx.shadowBlur = 15;
			ctx.lineWidth = 2.5 * state.arrivalEffect;
			ctx.beginPath(); ctx.arc(exit.x, exit.y, radius, state.elapsed + ring, state.elapsed + ring + Math.PI * 1.5); ctx.stroke();
		}
		ctx.restore();
	}

	function drawCornerOrnaments() {
		const corners = [[30, 30, 1, 1], [W - 30, 30, -1, 1], [30, H - 30, 1, -1], [W - 30, H - 30, -1, -1]];
		corners.forEach(([x, y, sx, sy]) => {
			ctx.save();
			ctx.translate(x, y);
			ctx.scale(sx, sy);
			ctx.strokeStyle = "rgba(115,86,47,.48)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, 24); ctx.quadraticCurveTo(0, 0, 24, 0);
			ctx.moveTo(5, 17); ctx.quadraticCurveTo(5, 5, 17, 5);
			ctx.stroke();
			ctx.fillStyle = "rgba(145,102,47,.68)";
			ctx.beginPath(); ctx.arc(5, 5, 1.7, 0, Math.PI * 2); ctx.fill();
			ctx.restore();
		});
	}

	function drawMarginalia() {
		ctx.save();
		ctx.translate(state.parallax.x * .32, state.parallax.y * .32);
		ctx.globalAlpha = .47;
		ctx.strokeStyle = "#9b7950";
		ctx.fillStyle = "#9b7950";
		ctx.lineWidth = 1.2;
		// Fine hand-inked diagrams at the page margins.
		ctx.beginPath();
		ctx.arc(72, 179, 23, .3, Math.PI * 1.82);
		ctx.moveTo(52, 200); ctx.quadraticCurveTo(68, 208, 87, 198);
		ctx.moveTo(69, 160); ctx.lineTo(72, 176); ctx.lineTo(82, 169);
		ctx.stroke();
		ctx.font = "italic 13px Georgia";
		ctx.fillText("marginalia", 41, 218);
		ctx.font = "italic 21px Georgia";
		ctx.fillText("✳", 68, 155);
		ctx.save();
		ctx.translate(72, 179);
		ctx.rotate(state.elapsed * .12);
		ctx.strokeStyle = "rgba(67,116,112,.58)";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.arc(0, 0, 31, state.elapsed * .2, state.elapsed * .2 + Math.PI * 1.4);
		ctx.moveTo(-35, 0); ctx.lineTo(-29, 0); ctx.moveTo(29, 0); ctx.lineTo(35, 0);
		ctx.moveTo(0, -35); ctx.lineTo(0, -29); ctx.moveTo(0, 29); ctx.lineTo(0, 35);
		ctx.stroke();
		ctx.restore();
		ctx.beginPath();
		ctx.moveTo(913, 332); ctx.bezierCurveTo(941, 345, 920, 361, 941, 373);
		ctx.moveTo(913, 346); ctx.bezierCurveTo(931, 353, 925, 364, 942, 383);
		ctx.stroke();
		ctx.font = "italic 12px Georgia";
		ctx.fillText("nota bene", 902, 397);
		ctx.globalAlpha = .32;
		ctx.strokeStyle = "#6e7353";
		ctx.beginPath();
		ctx.moveTo(345, 80); ctx.quadraticCurveTo(368, 69, 389, 80);
		ctx.moveTo(354, 84); ctx.lineTo(362, 96); ctx.lineTo(370, 84); ctx.lineTo(378, 96); ctx.lineTo(387, 81);
		ctx.stroke();
		ctx.restore();
	}

	function traceRoute() {
		ctx.beginPath();
		route.points.forEach((point, index) => {
			if (index === 0) ctx.moveTo(point.x, point.y);
			else ctx.lineTo(point.x, point.y);
		});
	}

	function drawTube() {
		traceRoute();
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		ctx.strokeStyle = "rgba(54,45,31,.34)";
		ctx.lineWidth = 48;
		ctx.shadowColor = "rgba(58,48,31,.26)";
		ctx.shadowBlur = 12;
		ctx.stroke();
		ctx.shadowBlur = 0;
		traceRoute();
		ctx.strokeStyle = "#8e7045";
		ctx.lineWidth = 41;
		ctx.stroke();
		traceRoute();
		ctx.strokeStyle = "#c2a266";
		ctx.lineWidth = 35;
		ctx.stroke();
		traceRoute();
		ctx.strokeStyle = "#f2e6c6";
		ctx.lineWidth = 28;
		ctx.stroke();
		traceRoute();
		ctx.strokeStyle = "rgba(75,151,202,.65)";
		ctx.lineWidth = 2;
		ctx.shadowColor = "rgba(78,174,238,.64)";
		ctx.shadowBlur = 7;
		ctx.setLineDash([2, 8]);
		ctx.lineDashOffset = -state.elapsed * 12;
		ctx.stroke();
		ctx.lineDashOffset = 0;
		ctx.setLineDash([]);
		ctx.shadowBlur = 0;
		[0, 1, 2].forEach((stream) => {
			traceRoute();
			ctx.strokeStyle = stream === 1 ? "rgba(167,135,241,.48)" : "rgba(74,187,240,.42)";
			ctx.lineWidth = 1.2;
			ctx.shadowColor = stream === 1 ? "#9e7feb" : "#56c4ff";
			ctx.shadowBlur = 5;
			ctx.setLineDash([1, 15 + stream * 3]);
			ctx.lineDashOffset = -state.elapsed * (23 + stream * 8) - stream * 11;
			ctx.stroke();
		});
		ctx.shadowBlur = 0;
		ctx.lineDashOffset = 0;
		ctx.setLineDash([]);
		for (let mote = 0; mote < 9; mote += 1) {
			const flow = (state.elapsed * (38 + mote * 2.2) + mote * routeLength / 9) % routeLength;
			const position = pointAt(flow);
			const hue = mote % 3 === 0 ? "#c2a8ff" : "#87ddff";
			ctx.save();
			ctx.globalAlpha = .42 + .35 * Math.sin(state.elapsed * 4 + mote) ** 2;
			ctx.fillStyle = hue;
			ctx.shadowColor = hue;
			ctx.shadowBlur = 7;
			ctx.beginPath(); ctx.arc(position.x, position.y, 1.1 + (mote % 3) * .35, 0, Math.PI * 2); ctx.fill();
			ctx.restore();
		}

		const ionPoint = pointAt(state.distance);
		if (state.distance > 0) {
			ctx.save();
			ctx.beginPath();
			route.points.forEach((point, index) => {
				if (point.distance > state.distance) return;
				if (index === 0) ctx.moveTo(point.x, point.y);
				else ctx.lineTo(point.x, point.y);
			});
			ctx.lineTo(ionPoint.x, ionPoint.y);
			const trail = ctx.createLinearGradient(ionPoint.x, ionPoint.y, routeKnots[0].x, routeKnots[0].y);
			trail.addColorStop(0, "rgba(69,190,255,.92)");
			trail.addColorStop(.58, "rgba(137,127,245,.76)");
			trail.addColorStop(1, "rgba(207,151,57,.62)");
			ctx.strokeStyle = trail;
			ctx.lineWidth = 4;
			ctx.lineCap = "round";
			ctx.shadowColor = "rgba(65,171,255,.75)";
			ctx.shadowBlur = 17;
			ctx.stroke();
			ctx.restore();
		}
	}

	function drawStation(index) {
		const position = pointAt(targetDistance(index));
		const active = index < state.stage;
		const waiting = index === state.stage && state.mode === "awaiting";
		ctx.save();
		ctx.translate(position.x, position.y);
		ctx.fillStyle = active ? "#78917c" : waiting ? "#a97937" : "#e5d7b6";
		ctx.strokeStyle = active ? "#526c5b" : waiting ? "#94662f" : "#9b8150";
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.arc(0, 0, waiting ? 15 : 12, 0, Math.PI * 2);
		ctx.fill(); ctx.stroke();
		ctx.strokeStyle = active ? "rgba(64,123,105,.55)" : "rgba(148,111,53,.42)";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.arc(0, 0, waiting ? 20 + Math.sin(state.elapsed * 5) * 2 : 17, state.elapsed * .45, state.elapsed * .45 + Math.PI * 1.7);
		ctx.stroke();
		ctx.beginPath();
		for (let tick = 0; tick < 8; tick += 1) {
			const angle = tick * Math.PI / 4;
			ctx.moveTo(Math.cos(angle) * 18, Math.sin(angle) * 18);
			ctx.lineTo(Math.cos(angle) * 21, Math.sin(angle) * 21);
		}
		ctx.stroke();
		ctx.fillStyle = active || waiting ? "#f3e7c8" : "#786547";
		ctx.font = "10px 'DM Mono', monospace";
		ctx.textAlign = "center"; ctx.textBaseline = "middle";
		ctx.fillText(String(index + 1).padStart(2, "0"), 0, 1);
		if (waiting) {
			ctx.strokeStyle = "rgba(169,121,55,.52)";
			ctx.lineWidth = 1;
			ctx.beginPath(); ctx.arc(0, 0, 22 + Math.sin(state.elapsed * 4) * 2, 0, Math.PI * 2); ctx.stroke();
		}
		ctx.restore();
	}

	function drawMirrors() {
		mirrorPoints.forEach((mirror, index) => {
			ctx.save();
			ctx.translate(mirror.x, mirror.y);
			ctx.rotate(state.mirrorDisplayAngles[index] * Math.PI / 180);
			const glint = state.mirrorGlints[index];
			ctx.shadowColor = state.polesOn[index] ? "rgba(55,166,151,.7)" : "rgba(110,79,34,.25)";
			ctx.shadowBlur = 5 + glint * 13;
			const metal = ctx.createLinearGradient(-7, -15, 7, 15);
			metal.addColorStop(0, "#715d43");
			metal.addColorStop(.2, state.polesOn[index] ? "#8dd0bd" : "#c6b184");
			metal.addColorStop(.42, "#f4e3ba");
			metal.addColorStop(.58, state.polesOn[index] ? "#419b96" : "#8e7950");
			metal.addColorStop(.8, "#e5d4ac");
			metal.addColorStop(1, "#6e5940");
			ctx.fillStyle = metal;
			ctx.strokeStyle = glint > .05 ? "#fff0c1" : "#806943";
			ctx.lineWidth = 1 + glint * .7;
			ctx.beginPath();
			ctx.moveTo(-2, -19); ctx.lineTo(3, -15); ctx.lineTo(4, 14); ctx.lineTo(1, 19); ctx.lineTo(-4, 14); ctx.lineTo(-3, -15); ctx.closePath();
			ctx.fill(); ctx.stroke();
			ctx.shadowBlur = 0;
			ctx.strokeStyle = "rgba(255,249,226,.78)";
			ctx.lineWidth = 1;
			ctx.beginPath(); ctx.moveTo(-1, -14); ctx.lineTo(-1, 11); ctx.stroke();
			if (glint > 0) {
				const sweepY = 18 - (1 - glint) * 36;
				ctx.globalAlpha = glint;
				ctx.strokeStyle = "#ffffff";
				ctx.lineWidth = 2;
				ctx.shadowColor = "#fff2c5";
				ctx.shadowBlur = 9;
				ctx.beginPath(); ctx.moveTo(-3, sweepY); ctx.lineTo(4, sweepY - 5); ctx.stroke();
			}
			ctx.restore();
			ctx.fillStyle = "rgba(111,88,51,.72)";
			ctx.font = "7px 'DM Mono', monospace";
			ctx.textAlign = "center";
			ctx.fillText(fieldGlyphs[index], mirror.x + 12, mirror.y - 17);
		});
	}

	function drawQuadrupole() {
		const center = { x: 846, y: 156 };
		ctx.save();
		ctx.strokeStyle = "rgba(119,92,51,.42)";
		ctx.lineWidth = 1;
		ctx.beginPath(); ctx.arc(center.x, center.y, 59, 0, Math.PI * 2); ctx.stroke();
		ctx.beginPath(); ctx.arc(center.x, center.y, 49, 0, Math.PI * 2); ctx.setLineDash([2, 4]); ctx.stroke(); ctx.setLineDash([]);
		ctx.fillStyle = "rgba(143,111,59,.55)";
		ctx.font = "8px 'DM Mono', monospace";
		ctx.textAlign = "center";
		ctx.fillText("QUADRUPOLAR LENS", center.x, 231);
		fieldPoints.forEach((point, index) => {
			const positive = state.signs[index] > 0;
			const enabled = state.polesOn[index];
			const seals = activeLevel().seals;
			const glow = index === (state.stage < seals.length ? seals[state.stage].field : -1);
			if (enabled) {
				ctx.save();
				const pulse = state.fieldPulses[index];
				ctx.globalAlpha = .2 + .12 * (.5 + .5 * Math.sin(state.elapsed * 3 + index)) + pulse * .32;
				ctx.strokeStyle = positive ? "#45baff" : "#a17af5";
				ctx.lineWidth = 1 + pulse * 1.8;
				ctx.setLineDash([2, 3]);
				ctx.beginPath(); ctx.arc(point.x, point.y, 19 + (1 - pulse) * 29 + Math.sin(state.elapsed * 2 + index) * 2, 0, Math.PI * 2); ctx.stroke();
				ctx.setLineDash([]);
				ctx.restore();
			}
			ctx.save();
			ctx.translate(point.x, point.y);
			if (glow || enabled) {
				ctx.shadowColor = enabled ? (positive ? "rgba(67,190,255,.92)" : "rgba(158,116,255,.92)") : "rgba(190,130,48,.42)";
				ctx.shadowBlur = enabled ? 15 : 7;
			}
			ctx.globalAlpha = enabled ? 1 : .68;
			ctx.fillStyle = enabled ? (positive ? "#51bfff" : "#9b7bf3") : "#c4b998";
			ctx.strokeStyle = enabled ? (positive ? "#286f9c" : "#59419b") : "#9c9278";
			ctx.lineWidth = glow ? 1.8 : 1;
			ctx.beginPath();
			ctx.roundRect(-12, -12, 24, 24, 3);
			ctx.fill(); ctx.stroke();
			ctx.shadowBlur = 0;
			ctx.fillStyle = positive ? "#635c43" : "#f4dfbb";
			ctx.font = "11px Georgia";
			ctx.textAlign = "center"; ctx.textBaseline = "middle";
			ctx.fillText(positive ? "+" : "−", 0, 1);
			ctx.globalAlpha = 1;
			ctx.fillStyle = enabled ? (positive ? "#b3edff" : "#dfcaff") : "#928c78";
			ctx.beginPath(); ctx.arc(10, -10, 2.2, 0, Math.PI * 2); ctx.fill();
			ctx.restore();
		});
		ctx.fillStyle = "#8d774b";
		ctx.beginPath(); ctx.arc(center.x, center.y, 4, 0, Math.PI * 2); ctx.fill();
		ctx.restore();
	}

	function drawInk() {
		inkMarks.forEach((mark, index) => {
			const ink = inkPosition(mark, state.elapsed);
			const opacity = inkOpacity(mark, state.elapsed);
			const pulse = .9 + Math.sin(state.elapsed * 3 + index) * .1;
			ctx.save();
			ctx.translate(ink.x, ink.y);
			ctx.rotate(ink.angle);
			ctx.globalAlpha = opacity;
			ctx.shadowColor = "rgba(78,39,35,.28)";
			ctx.shadowBlur = 8 * opacity;
			ctx.fillStyle = "rgba(114,45,57,.22)";
			ctx.beginPath(); ctx.ellipse(0, 0, 13 * pulse, 8 * pulse, .4, 0, Math.PI * 2); ctx.fill();
			ctx.fillStyle = "#74433d";
			ctx.beginPath();
			ctx.ellipse(0, 0, 8 * pulse, 5 * pulse, .4, 0, Math.PI * 2);
			ctx.fill();
			ctx.shadowBlur = 0;
			ctx.strokeStyle = "rgba(70,43,37,.7)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(-3, -3); ctx.quadraticCurveTo(0, -9, 3, -3);
			ctx.moveTo(-2, 2); ctx.quadraticCurveTo(2, 5, 4, 1);
			ctx.stroke();
			for (let fleck = 0; fleck < 3; fleck += 1) {
				const drift = Math.sin(state.elapsed * 2 + index + fleck) * 2;
				ctx.globalAlpha = opacity * (.35 - fleck * .08);
				ctx.fillStyle = "#683b48";
				ctx.beginPath(); ctx.arc(-11 - fleck * 4, drift, 1.1 - fleck * .2, 0, Math.PI * 2); ctx.fill();
			}
			ctx.restore();
		});
	}

	function drawIon() {
		const ion = state.ion;
		const headingPoint = pointAt(Math.min(routeLength, state.distance + 4));
		const angle = Math.hypot(ion.vx, ion.vy) > 1
			? Math.atan2(ion.vy, ion.vx)
			: Math.atan2(headingPoint.y - ion.y, headingPoint.x - ion.x);
		const idlePulse = .78 + .22 * Math.sin(state.elapsed * (state.mode === "running" ? 8 : 2.7));
		ctx.save();
		ctx.translate(ion.x, ion.y);
		ctx.rotate(angle);
		ctx.globalAlpha = idlePulse;
		ctx.globalCompositeOperation = "screen";
		const aura = ctx.createRadialGradient(0, 0, 1, 0, 0, 23);
		aura.addColorStop(0, "rgba(239,252,255,.98)");
		aura.addColorStop(.16, "rgba(91,211,255,.82)");
		aura.addColorStop(.48, "rgba(131,105,244,.32)");
		aura.addColorStop(1, "rgba(75,131,238,0)");
		ctx.fillStyle = aura;
		ctx.beginPath(); ctx.arc(0, 0, 23, 0, Math.PI * 2); ctx.fill();
		ctx.globalCompositeOperation = "source-over";
		ctx.shadowColor = "rgba(64,196,255,.98)";
		ctx.shadowBlur = 23;
		ctx.fillStyle = "#effbff";
		ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
		ctx.shadowBlur = 7;
		ctx.fillStyle = "#55caff";
		ctx.beginPath(); ctx.arc(0, 0, 2.7, 0, Math.PI * 2); ctx.fill();
		ctx.shadowBlur = 0;
		ctx.strokeStyle = "rgba(157,122,255,.78)";
		ctx.lineWidth = 1;
		ctx.beginPath(); ctx.ellipse(0, 0, 13 + Math.sin(state.elapsed * 5) * 1.5, 8, .25, 0, Math.PI * 2); ctx.stroke();
		ctx.strokeStyle = "rgba(85,201,255,.9)";
		ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-20, 0); ctx.stroke();
		ctx.restore();
	}

	function drawParticles() {
		if (!state.effectsOn) return;
		state.particles.forEach((particle) => {
			ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
			ctx.fillStyle = particle.color;
			ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2); ctx.fill();
		});
		ctx.globalAlpha = 1;
	}

	function drawOverlay() {
		let title = "";
		let subtitle = "";
		if (state.mode === "ready") {
			title = "A living folio";
			subtitle = "BEGIN THE STUDY TO RELEASE THE ION";
		} else if (state.mode === "paused") {
			title = "Study paused";
			subtitle = "PRESS P OR RESUME TO CONTINUE";
		} else if (state.mode === "won") {
			title = "The field is focused";
			subtitle = "FOLIO COMPLETE  ·  RESTART TO STUDY AGAIN";
		} else if (state.mode === "lost") {
			title = "Ink overtakes the page";
			subtitle = "RESTART THE STUDY TO TRY AGAIN";
		}
		if (!title) return;

		ctx.save();
		ctx.fillStyle = state.mode === "ready" ? "rgba(230,220,192,.14)" : "rgba(35,42,34,.35)";
		ctx.fillRect(0, 0, W, H);
		const x = W / 2;
		const y = H / 2;
		ctx.fillStyle = "rgba(233,222,193,.93)";
		ctx.strokeStyle = "rgba(126,98,57,.58)";
		ctx.lineWidth = 1;
		ctx.fillRect(x - 191, y - 51, 382, 102);
		ctx.strokeRect(x - 191, y - 51, 382, 102);
		ctx.textAlign = "center";
		ctx.fillStyle = "#273832";
		ctx.font = "600 29px 'Playfair Display', Georgia, serif";
		ctx.fillText(title, x, y - 5);
		ctx.fillStyle = "#806c49";
		ctx.font = "9px 'DM Mono', monospace";
		ctx.fillText(subtitle, x, y + 22);
		ctx.restore();
	}

	function drawLevelBanner() {
		if (state.levelBanner <= 0) return;
		const fade = Math.min(1, state.levelBanner * 1.7);
		const slide = (1 - fade) * -10;
		ctx.save();
		ctx.globalAlpha = fade;
		ctx.translate(0, slide);
		const x = W / 2 - 190;
		const y = 52;
		ctx.fillStyle = "rgba(27,48,48,.84)";
		ctx.strokeStyle = "rgba(218,180,99,.9)";
		ctx.lineWidth = 1;
		ctx.fillRect(x, y, 380, 42);
		ctx.strokeRect(x + .5, y + .5, 379, 41);
		ctx.textAlign = "center";
		ctx.fillStyle = "#eed899";
		ctx.font = "8px 'DM Mono', monospace";
		ctx.fillText(`FOLIO ${romanNumerals[activeLevelIndex]} · CHAPTER ${String(activeLevelIndex + 1).padStart(2, "0")}`, W / 2, y + 15);
		ctx.fillStyle = "#f6edd1";
		ctx.font = "500 15px 'Playfair Display', Georgia, serif";
		ctx.fillText(activeLevel().name, W / 2, y + 33);
		ctx.restore();
	}

	function draw() {
		ctx.save();
		if (state.shake > 0) {
			const intensity = state.shake * 11;
			ctx.translate((Math.random() - .5) * intensity, (Math.random() - .5) * intensity);
		}
		ctx.translate(state.parallax.x, state.parallax.y);
		drawPaper();
		drawAtmosphere();
		drawAmbientMotes();
		drawFieldRibbons();
		drawMarginalia();
		drawTube();
		drawEnergyConnections();
		drawMirrors();
		checkpointFractions.forEach((_, index) => drawStation(index));
		drawQuadrupole();
		drawInk();
		drawIon();
		drawCollisionAndArrivalEffects();
		drawParticles();
		if (state.flash > 0) {
			ctx.fillStyle = `rgba(255,244,196,${state.flash * .12})`;
			ctx.fillRect(0, 0, W, H);
		}
		drawOverlay();
		drawLevelBanner();
		if (state.transitionTimer > 0) {
			ctx.fillStyle = `rgba(18,34,41,${state.transitionTimer * .48})`;
			ctx.fillRect(0, 0, W, H);
		}
		ctx.restore();
	}

	let lastTime = performance.now();
	function frame(now) {
		const dt = Math.min(.04, (now - lastTime) / 1000);
		lastTime = now;
		update(dt);
		draw();
		requestAnimationFrame(frame);
	}

	ui.switches.forEach((button) => {
		button.addEventListener("click", () => toggleField(button.dataset.field));
	});
	canvas.addEventListener("pointermove", (event) => {
		const bounds = canvas.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width - .5;
		const y = (event.clientY - bounds.top) / bounds.height - .5;
		state.parallax.targetX = -x * 7;
		state.parallax.targetY = -y * 5;
	});
	canvas.addEventListener("pointerleave", () => {
		state.parallax.targetX = 0;
		state.parallax.targetY = 0;
	});
	ui.chargeSwitches.forEach((button) => {
		button.addEventListener("click", () => flipPoleCharge(button.dataset.field));
	});
	ui.start.addEventListener("click", startOrResume);
	document.querySelector("#menu-start").addEventListener("click", () => {
		beginLevel(progress.unlocked);
	});
	document.querySelector("#menu-instructions").addEventListener("click", () => {
		ui.menuHome.hidden = true;
		ui.instructionsPanel.hidden = false;
	});
	document.querySelector("#menu-levels").addEventListener("click", () => {
		ui.menuHome.hidden = true;
		ui.levelsPanel.hidden = false;
	});
	document.querySelector("#menu-settings").addEventListener("click", () => {
		ui.menuHome.hidden = true;
		ui.settingsPanel.hidden = false;
		syncSettings();
	});
	ui.settingsSound.addEventListener("click", () => setSoundEnabled(!state.soundOn));
	ui.settingsEffects.addEventListener("click", () => {
		state.effectsOn = !state.effectsOn;
		saveSettings();
	});
	document.querySelectorAll("[data-menu-back]").forEach((button) => {
		button.addEventListener("click", () => {
			ui.instructionsPanel.hidden = true;
			ui.levelsPanel.hidden = true;
			ui.settingsPanel.hidden = true;
			ui.menuHome.hidden = false;
		});
	});
	ui.levelList.addEventListener("click", (event) => {
		const choice = event.target.closest("[data-level]");
		if (choice && !choice.disabled) beginLevel(Number(choice.dataset.level));
	});
	ui.nextLevel.addEventListener("click", () => beginLevel(activeLevelIndex + 1));
	ui.replayLevel.addEventListener("click", () => beginLevel(activeLevelIndex));
	ui.victoryLevels.addEventListener("click", () => {
		ui.victoryScreen.hidden = true;
		ui.instructionsPanel.hidden = true;
		ui.menuHome.hidden = true;
		ui.levelsPanel.hidden = false;
		ui.titleScreen.hidden = false;
		renderLevelSelector();
	});
	ui.pause.addEventListener("click", togglePause);
	ui.hintButton.addEventListener("click", showHint);
	ui.helpButton.addEventListener("click", openHelp);
	ui.helpClose.addEventListener("click", closeHelp);
	ui.helpScreen.addEventListener("click", (event) => {
		if (event.target === ui.helpScreen) closeHelp();
	});
	ui.restart.addEventListener("click", () => {
		beginLevel(activeLevelIndex);
	});
	document.addEventListener("keydown", (event) => {
		if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
		if (!ui.helpScreen.hidden) {
			if (event.key === "Escape") closeHelp();
			return;
		}
		if (!ui.titleScreen.hidden) {
			if (event.key === "Escape" && ui.menuHome.hidden) {
				ui.instructionsPanel.hidden = true;
				ui.levelsPanel.hidden = true;
				ui.settingsPanel.hidden = true;
				ui.menuHome.hidden = false;
			}
			return;
		}
		const digitKey = /^Digit([1-4])$/.exec(event.code);
		if (digitKey) {
			event.preventDefault();
			const field = Number(digitKey[1]) - 1;
			if (event.shiftKey) flipPoleCharge(field);
			else toggleField(field);
		} else if (/^[1-4]$/.test(event.key)) {
			event.preventDefault();
			toggleField(Number(event.key) - 1);
		} else if (event.key.toLowerCase() === "p" || event.key === "Escape") {
			togglePause();
		} else if (event.key.toLowerCase() === "h") {
			showHint();
		} else if (event.key.toLowerCase() === "r") {
			beginLevel(activeLevelIndex);
		}
	});
	ui.soundButton.addEventListener("click", () => setSoundEnabled(!state.soundOn));

	renderLevelSelector();
	syncSettings();
	resetGame();
	requestAnimationFrame(frame);
})();

