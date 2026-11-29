// Load the game as a classic script so the project also works from file:// URLs.
(() => {
	const gameScript = document.createElement("script");
	gameScript.src = "game.js";
	gameScript.async = true;
	gameScript.onerror = () => {
		const status = document.querySelector("#status-message");
		if (status) status.textContent = "The game script could not load. Reopen index.html from the project folder.";
	};
	document.head.append(gameScript);
})();
