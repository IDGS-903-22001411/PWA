module.exports = {
	globDirectory: './',
	globPatterns: [
		'**/*.{json,css,html,js,png}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};