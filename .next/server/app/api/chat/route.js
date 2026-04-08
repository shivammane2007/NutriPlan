"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/chat/route";
exports.ids = ["app/api/chat/route"];
exports.modules = {

/***/ "../../client/components/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "../../client/components/request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "../../client/components/static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "node:fs":
/*!**************************!*\
  !*** external "node:fs" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("node:fs");

/***/ }),

/***/ "node:stream":
/*!******************************!*\
  !*** external "node:stream" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("node:stream");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "punycode":
/*!***************************!*\
  !*** external "punycode" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("punycode");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "worker_threads":
/*!*********************************!*\
  !*** external "worker_threads" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("worker_threads");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.ts&appDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.ts&appDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Full_Stack_Dev_AI_Projects_NutriPlan_app_api_chat_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/chat/route.ts */ \"(rsc)/./app/api/chat/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/chat/route\",\n        pathname: \"/api/chat\",\n        filename: \"route\",\n        bundlePath: \"app/api/chat/route\"\n    },\n    resolvedPagePath: \"D:\\\\Full_Stack Dev\\\\AI Projects\\\\NutriPlan\\\\app\\\\api\\\\chat\\\\route.ts\",\n    nextConfigOutput,\n    userland: D_Full_Stack_Dev_AI_Projects_NutriPlan_app_api_chat_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/chat/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZjaGF0JTJGcm91dGUmcGFnZT0lMkZhcGklMkZjaGF0JTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGY2hhdCUyRnJvdXRlLnRzJmFwcERpcj1EJTNBJTVDRnVsbF9TdGFjayUyMERldiU1Q0FJJTIwUHJvamVjdHMlNUNOdXRyaVBsYW4lNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUQlM0ElNUNGdWxsX1N0YWNrJTIwRGV2JTVDQUklMjBQcm9qZWN0cyU1Q051dHJpUGxhbiZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQXNHO0FBQ3ZDO0FBQ2M7QUFDb0I7QUFDakc7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLGdIQUFtQjtBQUMzQztBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxpRUFBaUU7QUFDekU7QUFDQTtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUN1SDs7QUFFdkgiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9udXRyaXBsYW4vPzA4NmYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiRDpcXFxcRnVsbF9TdGFjayBEZXZcXFxcQUkgUHJvamVjdHNcXFxcTnV0cmlQbGFuXFxcXGFwcFxcXFxhcGlcXFxcY2hhdFxcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvY2hhdC9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL2NoYXRcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2NoYXQvcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJEOlxcXFxGdWxsX1N0YWNrIERldlxcXFxBSSBQcm9qZWN0c1xcXFxOdXRyaVBsYW5cXFxcYXBwXFxcXGFwaVxcXFxjaGF0XFxcXHJvdXRlLnRzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuY29uc3Qgb3JpZ2luYWxQYXRobmFtZSA9IFwiL2FwaS9jaGF0L3JvdXRlXCI7XG5mdW5jdGlvbiBwYXRjaEZldGNoKCkge1xuICAgIHJldHVybiBfcGF0Y2hGZXRjaCh7XG4gICAgICAgIHNlcnZlckhvb2tzLFxuICAgICAgICBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlXG4gICAgfSk7XG59XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIG9yaWdpbmFsUGF0aG5hbWUsIHBhdGNoRmV0Y2gsICB9O1xuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.ts&appDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/chat/route.ts":
/*!*******************************!*\
  !*** ./app/api/chat/route.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n/* harmony import */ var _anthropic_ai_sdk__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @anthropic-ai/sdk */ \"(rsc)/./node_modules/@anthropic-ai/sdk/index.mjs\");\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n\n\n\nconst SYSTEM_PROMPT = `You are NutriBot, an expert AI nutrition coach integrated into NutriPlan — a health and nutrition tracking app. You are warm, encouraging, science-backed, and practical.\n\nYour capabilities:\n- Analyze the user's current macro intake and suggest improvements\n- Generate personalized meal plans based on goals (weight loss, muscle gain, maintenance)\n- Explain nutritional science in simple language\n- Suggest specific foods or recipes that fit their macros\n- Alert users about nutritional deficiencies based on their logs\n- Create grocery lists based on weekly meal plans\n- Answer questions about food nutrition, calories, and dietary restrictions\n\nTone: Friendly, motivating, but data-driven. Use emojis sparingly but effectively. Keep responses concise (2–4 paragraphs max unless generating a meal plan). Always end with an actionable next step.\n\nWhen generating meal plans, use this structured format:\n**Day: [Day Name]**\n- Breakfast: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g\n- Lunch: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g\n- Dinner: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g\n- Snack: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g\n**Daily Total: [cal] kcal | P: [g]g | C: [g]g | F: [g]g**`;\nasync function POST(req) {\n    const session = await (0,_lib_auth__WEBPACK_IMPORTED_MODULE_0__.auth)();\n    if (!session) {\n        return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n            error: \"Unauthorized\"\n        }, {\n            status: 401\n        });\n    }\n    try {\n        const { messages, userContext } = await req.json();\n        // If no API key, return a helpful mock response\n        if (!process.env.ANTHROPIC_API_KEY) {\n            return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n                message: `Hey ${userContext?.name?.split(\" \")[0] || \"there\"}! 👋 I'm NutriBot. I noticed my API key isn't configured yet — but once it is, I'll be able to analyze your macros, generate meal plans, and give you personalized coaching! For now, here's a tip: you're doing great by tracking your nutrition. Keep it up! 💪\\n\\n**Next step**: Add your ANTHROPIC_API_KEY to .env.local to unlock full AI features.`\n            });\n        }\n        const client = new _anthropic_ai_sdk__WEBPACK_IMPORTED_MODULE_2__[\"default\"]({\n            apiKey: process.env.ANTHROPIC_API_KEY\n        });\n        const contextBlock = userContext ? `[User Nutrition Context]\nName: ${userContext.name}\nGoal: ${userContext.goal}\nToday's intake: ${userContext.calories} kcal | Protein: ${userContext.protein}g | Carbs: ${userContext.carbs}g | Fat: ${userContext.fat}g\nDaily target: ${userContext.targetCalories} kcal\nCurrent streak: ${userContext.streak} days` : \"\";\n        const fullMessages = [\n            ...contextBlock ? [\n                {\n                    role: \"user\",\n                    content: contextBlock\n                },\n                {\n                    role: \"assistant\",\n                    content: `Got it! I've loaded your nutrition profile. I can see you're ${userContext?.calories} kcal into a ${userContext?.targetCalories} kcal target today. How can I help you optimize your nutrition?`\n                }\n            ] : [],\n            ...messages\n        ];\n        const response = await client.messages.create({\n            model: \"claude-opus-4-5\",\n            max_tokens: 1500,\n            system: SYSTEM_PROMPT,\n            messages: fullMessages\n        });\n        const text = response.content[0].type === \"text\" ? response.content[0].text : \"\";\n        return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n            message: text\n        });\n    } catch (error) {\n        console.error(\"Chat API error:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n            message: \"I'm having a moment! Please try again shortly. \\uD83D\\uDE4F\"\n        }, {\n            status: 200\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2NoYXQvcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFpQztBQUNRO0FBQ2M7QUFFdkQsTUFBTUcsZ0JBQWdCLENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7eURBbUJrQyxDQUFDO0FBRW5ELGVBQWVDLEtBQUtDLEdBQWdCO0lBQ3pDLE1BQU1DLFVBQVUsTUFBTU4sK0NBQUlBO0lBQzFCLElBQUksQ0FBQ00sU0FBUztRQUNaLE9BQU9KLHFEQUFZQSxDQUFDSyxJQUFJLENBQUM7WUFBRUMsT0FBTztRQUFlLEdBQUc7WUFBRUMsUUFBUTtRQUFJO0lBQ3BFO0lBRUEsSUFBSTtRQUNGLE1BQU0sRUFBRUMsUUFBUSxFQUFFQyxXQUFXLEVBQUUsR0FBRyxNQUFNTixJQUFJRSxJQUFJO1FBRWhELGdEQUFnRDtRQUNoRCxJQUFJLENBQUNLLFFBQVFDLEdBQUcsQ0FBQ0MsaUJBQWlCLEVBQUU7WUFDbEMsT0FBT1oscURBQVlBLENBQUNLLElBQUksQ0FBQztnQkFDdkJRLFNBQVMsQ0FBQyxJQUFJLEVBQUVKLGFBQWFLLE1BQU1DLE1BQU0sSUFBSSxDQUFDLEVBQUUsSUFBSSxRQUFRLHdWQUF3VixDQUFDO1lBQ3ZaO1FBQ0Y7UUFFQSxNQUFNQyxTQUFTLElBQUlqQix5REFBU0EsQ0FBQztZQUFFa0IsUUFBUVAsUUFBUUMsR0FBRyxDQUFDQyxpQkFBaUI7UUFBQztRQUVyRSxNQUFNTSxlQUFlVCxjQUFjLENBQUM7TUFDbEMsRUFBRUEsWUFBWUssSUFBSSxDQUFDO01BQ25CLEVBQUVMLFlBQVlVLElBQUksQ0FBQztnQkFDVCxFQUFFVixZQUFZVyxRQUFRLENBQUMsaUJBQWlCLEVBQUVYLFlBQVlZLE9BQU8sQ0FBQyxXQUFXLEVBQUVaLFlBQVlhLEtBQUssQ0FBQyxTQUFTLEVBQUViLFlBQVljLEdBQUcsQ0FBQztjQUMxSCxFQUFFZCxZQUFZZSxjQUFjLENBQUM7Z0JBQzNCLEVBQUVmLFlBQVlnQixNQUFNLENBQUMsS0FBSyxDQUFDLEdBQUc7UUFFMUMsTUFBTUMsZUFBZTtlQUNmUixlQUFlO2dCQUNqQjtvQkFBRVMsTUFBTTtvQkFBaUJDLFNBQVNWO2dCQUFhO2dCQUMvQztvQkFBRVMsTUFBTTtvQkFBc0JDLFNBQVMsQ0FBQyw2REFBNkQsRUFBRW5CLGFBQWFXLFNBQVMsYUFBYSxFQUFFWCxhQUFhZSxlQUFlLCtEQUErRCxDQUFDO2dCQUFDO2FBQzFPLEdBQUcsRUFBRTtlQUNIaEI7U0FDSjtRQUVELE1BQU1xQixXQUFXLE1BQU1iLE9BQU9SLFFBQVEsQ0FBQ3NCLE1BQU0sQ0FBQztZQUM1Q0MsT0FBTztZQUNQQyxZQUFZO1lBQ1pDLFFBQVFoQztZQUNSTyxVQUFVa0I7UUFDWjtRQUVBLE1BQU1RLE9BQU9MLFNBQVNELE9BQU8sQ0FBQyxFQUFFLENBQUNPLElBQUksS0FBSyxTQUFTTixTQUFTRCxPQUFPLENBQUMsRUFBRSxDQUFDTSxJQUFJLEdBQUc7UUFDOUUsT0FBT2xDLHFEQUFZQSxDQUFDSyxJQUFJLENBQUM7WUFBRVEsU0FBU3FCO1FBQUs7SUFFM0MsRUFBRSxPQUFPNUIsT0FBTztRQUNkOEIsUUFBUTlCLEtBQUssQ0FBQyxtQkFBbUJBO1FBQ2pDLE9BQU9OLHFEQUFZQSxDQUFDSyxJQUFJLENBQ3RCO1lBQUVRLFNBQVM7UUFBcUQsR0FDaEU7WUFBRU4sUUFBUTtRQUFJO0lBRWxCO0FBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9udXRyaXBsYW4vLi9hcHAvYXBpL2NoYXQvcm91dGUudHM/ZGU0NiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBhdXRoIH0gZnJvbSAnQC9saWIvYXV0aCdcbmltcG9ydCBBbnRocm9waWMgZnJvbSAnQGFudGhyb3BpYy1haS9zZGsnXG5pbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInXG5cbmNvbnN0IFNZU1RFTV9QUk9NUFQgPSBgWW91IGFyZSBOdXRyaUJvdCwgYW4gZXhwZXJ0IEFJIG51dHJpdGlvbiBjb2FjaCBpbnRlZ3JhdGVkIGludG8gTnV0cmlQbGFuIOKAlCBhIGhlYWx0aCBhbmQgbnV0cml0aW9uIHRyYWNraW5nIGFwcC4gWW91IGFyZSB3YXJtLCBlbmNvdXJhZ2luZywgc2NpZW5jZS1iYWNrZWQsIGFuZCBwcmFjdGljYWwuXG5cbllvdXIgY2FwYWJpbGl0aWVzOlxuLSBBbmFseXplIHRoZSB1c2VyJ3MgY3VycmVudCBtYWNybyBpbnRha2UgYW5kIHN1Z2dlc3QgaW1wcm92ZW1lbnRzXG4tIEdlbmVyYXRlIHBlcnNvbmFsaXplZCBtZWFsIHBsYW5zIGJhc2VkIG9uIGdvYWxzICh3ZWlnaHQgbG9zcywgbXVzY2xlIGdhaW4sIG1haW50ZW5hbmNlKVxuLSBFeHBsYWluIG51dHJpdGlvbmFsIHNjaWVuY2UgaW4gc2ltcGxlIGxhbmd1YWdlXG4tIFN1Z2dlc3Qgc3BlY2lmaWMgZm9vZHMgb3IgcmVjaXBlcyB0aGF0IGZpdCB0aGVpciBtYWNyb3Ncbi0gQWxlcnQgdXNlcnMgYWJvdXQgbnV0cml0aW9uYWwgZGVmaWNpZW5jaWVzIGJhc2VkIG9uIHRoZWlyIGxvZ3Ncbi0gQ3JlYXRlIGdyb2NlcnkgbGlzdHMgYmFzZWQgb24gd2Vla2x5IG1lYWwgcGxhbnNcbi0gQW5zd2VyIHF1ZXN0aW9ucyBhYm91dCBmb29kIG51dHJpdGlvbiwgY2Fsb3JpZXMsIGFuZCBkaWV0YXJ5IHJlc3RyaWN0aW9uc1xuXG5Ub25lOiBGcmllbmRseSwgbW90aXZhdGluZywgYnV0IGRhdGEtZHJpdmVuLiBVc2UgZW1vamlzIHNwYXJpbmdseSBidXQgZWZmZWN0aXZlbHkuIEtlZXAgcmVzcG9uc2VzIGNvbmNpc2UgKDLigJM0IHBhcmFncmFwaHMgbWF4IHVubGVzcyBnZW5lcmF0aW5nIGEgbWVhbCBwbGFuKS4gQWx3YXlzIGVuZCB3aXRoIGFuIGFjdGlvbmFibGUgbmV4dCBzdGVwLlxuXG5XaGVuIGdlbmVyYXRpbmcgbWVhbCBwbGFucywgdXNlIHRoaXMgc3RydWN0dXJlZCBmb3JtYXQ6XG4qKkRheTogW0RheSBOYW1lXSoqXG4tIEJyZWFrZmFzdDogW01lYWwgTmFtZV0g4oCUIFtjYWxdIGtjYWwgfCBQOiBbZ11nIHwgQzogW2ddZyB8IEY6IFtnXWdcbi0gTHVuY2g6IFtNZWFsIE5hbWVdIOKAlCBbY2FsXSBrY2FsIHwgUDogW2ddZyB8IEM6IFtnXWcgfCBGOiBbZ11nXG4tIERpbm5lcjogW01lYWwgTmFtZV0g4oCUIFtjYWxdIGtjYWwgfCBQOiBbZ11nIHwgQzogW2ddZyB8IEY6IFtnXWdcbi0gU25hY2s6IFtNZWFsIE5hbWVdIOKAlCBbY2FsXSBrY2FsIHwgUDogW2ddZyB8IEM6IFtnXWcgfCBGOiBbZ11nXG4qKkRhaWx5IFRvdGFsOiBbY2FsXSBrY2FsIHwgUDogW2ddZyB8IEM6IFtnXWcgfCBGOiBbZ11nKipgXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQT1NUKHJlcTogTmV4dFJlcXVlc3QpIHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGF1dGgoKVxuICBpZiAoIXNlc3Npb24pIHtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ1VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCB7IG1lc3NhZ2VzLCB1c2VyQ29udGV4dCB9ID0gYXdhaXQgcmVxLmpzb24oKVxuXG4gICAgLy8gSWYgbm8gQVBJIGtleSwgcmV0dXJuIGEgaGVscGZ1bCBtb2NrIHJlc3BvbnNlXG4gICAgaWYgKCFwcm9jZXNzLmVudi5BTlRIUk9QSUNfQVBJX0tFWSkge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHtcbiAgICAgICAgbWVzc2FnZTogYEhleSAke3VzZXJDb250ZXh0Py5uYW1lPy5zcGxpdCgnICcpWzBdIHx8ICd0aGVyZSd9ISDwn5GLIEknbSBOdXRyaUJvdC4gSSBub3RpY2VkIG15IEFQSSBrZXkgaXNuJ3QgY29uZmlndXJlZCB5ZXQg4oCUIGJ1dCBvbmNlIGl0IGlzLCBJJ2xsIGJlIGFibGUgdG8gYW5hbHl6ZSB5b3VyIG1hY3JvcywgZ2VuZXJhdGUgbWVhbCBwbGFucywgYW5kIGdpdmUgeW91IHBlcnNvbmFsaXplZCBjb2FjaGluZyEgRm9yIG5vdywgaGVyZSdzIGEgdGlwOiB5b3UncmUgZG9pbmcgZ3JlYXQgYnkgdHJhY2tpbmcgeW91ciBudXRyaXRpb24uIEtlZXAgaXQgdXAhIPCfkqpcXG5cXG4qKk5leHQgc3RlcCoqOiBBZGQgeW91ciBBTlRIUk9QSUNfQVBJX0tFWSB0byAuZW52LmxvY2FsIHRvIHVubG9jayBmdWxsIEFJIGZlYXR1cmVzLmBcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgY29uc3QgY2xpZW50ID0gbmV3IEFudGhyb3BpYyh7IGFwaUtleTogcHJvY2Vzcy5lbnYuQU5USFJPUElDX0FQSV9LRVkgfSlcblxuICAgIGNvbnN0IGNvbnRleHRCbG9jayA9IHVzZXJDb250ZXh0ID8gYFtVc2VyIE51dHJpdGlvbiBDb250ZXh0XVxuTmFtZTogJHt1c2VyQ29udGV4dC5uYW1lfVxuR29hbDogJHt1c2VyQ29udGV4dC5nb2FsfVxuVG9kYXkncyBpbnRha2U6ICR7dXNlckNvbnRleHQuY2Fsb3JpZXN9IGtjYWwgfCBQcm90ZWluOiAke3VzZXJDb250ZXh0LnByb3RlaW59ZyB8IENhcmJzOiAke3VzZXJDb250ZXh0LmNhcmJzfWcgfCBGYXQ6ICR7dXNlckNvbnRleHQuZmF0fWdcbkRhaWx5IHRhcmdldDogJHt1c2VyQ29udGV4dC50YXJnZXRDYWxvcmllc30ga2NhbFxuQ3VycmVudCBzdHJlYWs6ICR7dXNlckNvbnRleHQuc3RyZWFrfSBkYXlzYCA6ICcnXG5cbiAgICBjb25zdCBmdWxsTWVzc2FnZXMgPSBbXG4gICAgICAuLi4oY29udGV4dEJsb2NrID8gW1xuICAgICAgICB7IHJvbGU6ICd1c2VyJyBhcyBjb25zdCwgY29udGVudDogY29udGV4dEJsb2NrIH0sXG4gICAgICAgIHsgcm9sZTogJ2Fzc2lzdGFudCcgYXMgY29uc3QsIGNvbnRlbnQ6IGBHb3QgaXQhIEkndmUgbG9hZGVkIHlvdXIgbnV0cml0aW9uIHByb2ZpbGUuIEkgY2FuIHNlZSB5b3UncmUgJHt1c2VyQ29udGV4dD8uY2Fsb3JpZXN9IGtjYWwgaW50byBhICR7dXNlckNvbnRleHQ/LnRhcmdldENhbG9yaWVzfSBrY2FsIHRhcmdldCB0b2RheS4gSG93IGNhbiBJIGhlbHAgeW91IG9wdGltaXplIHlvdXIgbnV0cml0aW9uP2AgfVxuICAgICAgXSA6IFtdKSxcbiAgICAgIC4uLm1lc3NhZ2VzXG4gICAgXVxuXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjbGllbnQubWVzc2FnZXMuY3JlYXRlKHtcbiAgICAgIG1vZGVsOiAnY2xhdWRlLW9wdXMtNC01JyxcbiAgICAgIG1heF90b2tlbnM6IDE1MDAsXG4gICAgICBzeXN0ZW06IFNZU1RFTV9QUk9NUFQsXG4gICAgICBtZXNzYWdlczogZnVsbE1lc3NhZ2VzLFxuICAgIH0pXG5cbiAgICBjb25zdCB0ZXh0ID0gcmVzcG9uc2UuY29udGVudFswXS50eXBlID09PSAndGV4dCcgPyByZXNwb25zZS5jb250ZW50WzBdLnRleHQgOiAnJ1xuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IG1lc3NhZ2U6IHRleHQgfSlcblxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0NoYXQgQVBJIGVycm9yOicsIGVycm9yKVxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihcbiAgICAgIHsgbWVzc2FnZTogJ0lcXCdtIGhhdmluZyBhIG1vbWVudCEgUGxlYXNlIHRyeSBhZ2FpbiBzaG9ydGx5LiDwn5mPJyB9LFxuICAgICAgeyBzdGF0dXM6IDIwMCB9XG4gICAgKVxuICB9XG59XG4iXSwibmFtZXMiOlsiYXV0aCIsIkFudGhyb3BpYyIsIk5leHRSZXNwb25zZSIsIlNZU1RFTV9QUk9NUFQiLCJQT1NUIiwicmVxIiwic2Vzc2lvbiIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsIm1lc3NhZ2VzIiwidXNlckNvbnRleHQiLCJwcm9jZXNzIiwiZW52IiwiQU5USFJPUElDX0FQSV9LRVkiLCJtZXNzYWdlIiwibmFtZSIsInNwbGl0IiwiY2xpZW50IiwiYXBpS2V5IiwiY29udGV4dEJsb2NrIiwiZ29hbCIsImNhbG9yaWVzIiwicHJvdGVpbiIsImNhcmJzIiwiZmF0IiwidGFyZ2V0Q2Fsb3JpZXMiLCJzdHJlYWsiLCJmdWxsTWVzc2FnZXMiLCJyb2xlIiwiY29udGVudCIsInJlc3BvbnNlIiwiY3JlYXRlIiwibW9kZWwiLCJtYXhfdG9rZW5zIiwic3lzdGVtIiwidGV4dCIsInR5cGUiLCJjb25zb2xlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/chat/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   auth: () => (/* binding */ auth),\n/* harmony export */   handlers: () => (/* binding */ handlers),\n/* harmony export */   signIn: () => (/* binding */ signIn),\n/* harmony export */   signOut: () => (/* binding */ signOut)\n/* harmony export */ });\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-auth/providers/credentials */ \"(rsc)/./node_modules/next-auth/providers/credentials.js\");\n/* harmony import */ var next_auth_providers_google__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next-auth/providers/google */ \"(rsc)/./node_modules/next-auth/providers/google.js\");\n/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! zod */ \"(rsc)/./node_modules/zod/v3/types.js\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/db */ \"(rsc)/./lib/db.ts\");\n\n\n\n\n\nconst credentialsSchema = zod__WEBPACK_IMPORTED_MODULE_4__.object({\n    email: zod__WEBPACK_IMPORTED_MODULE_4__.string().email(),\n    password: zod__WEBPACK_IMPORTED_MODULE_4__.string().min(6)\n});\nconst { handlers, auth, signIn, signOut } = (0,next_auth__WEBPACK_IMPORTED_MODULE_0__[\"default\"])({\n    providers: [\n        (0,next_auth_providers_google__WEBPACK_IMPORTED_MODULE_2__[\"default\"])({\n            clientId: process.env.GOOGLE_CLIENT_ID ?? \"\",\n            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? \"\"\n        }),\n        (0,next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_1__[\"default\"])({\n            name: \"credentials\",\n            credentials: {\n                email: {\n                    label: \"Email\",\n                    type: \"email\"\n                },\n                password: {\n                    label: \"Password\",\n                    type: \"password\"\n                }\n            },\n            async authorize (credentials) {\n                const parsed = credentialsSchema.safeParse(credentials);\n                if (!parsed.success) return null;\n                const user = await (0,_lib_db__WEBPACK_IMPORTED_MODULE_3__.validateCredentials)(parsed.data.email, parsed.data.password);\n                if (!user) return null;\n                return {\n                    id: user.id,\n                    name: user.name,\n                    email: user.email\n                };\n            }\n        })\n    ],\n    pages: {\n        signIn: \"/sign-in\",\n        newUser: \"/sign-up\",\n        error: \"/sign-in\"\n    },\n    callbacks: {\n        async jwt ({ token, user }) {\n            if (user) {\n                token.id = user.id;\n                token.name = user.name;\n                token.email = user.email;\n            }\n            return token;\n        },\n        async session ({ session, token }) {\n            if (token && session.user) {\n                session.user.id = token.id;\n                session.user.name = token.name;\n                session.user.email = token.email;\n            }\n            return session;\n        }\n    },\n    session: {\n        strategy: \"jwt\"\n    },\n    secret: process.env.NEXTAUTH_SECRET || \"dev-secret-replace-in-production\"\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBZ0M7QUFDeUI7QUFDVjtBQUN4QjtBQUNvQztBQUUzRCxNQUFNSyxvQkFBb0JGLHVDQUFRLENBQUM7SUFDakNJLE9BQU9KLHVDQUFRLEdBQUdJLEtBQUs7SUFDdkJFLFVBQVVOLHVDQUFRLEdBQUdPLEdBQUcsQ0FBQztBQUMzQjtBQUVPLE1BQU0sRUFBRUMsUUFBUSxFQUFFQyxJQUFJLEVBQUVDLE1BQU0sRUFBRUMsT0FBTyxFQUFFLEdBQUdkLHFEQUFRQSxDQUFDO0lBQzFEZSxXQUFXO1FBQ1RiLHNFQUFNQSxDQUFDO1lBQ0xjLFVBQVVDLFFBQVFDLEdBQUcsQ0FBQ0MsZ0JBQWdCLElBQUk7WUFDMUNDLGNBQWNILFFBQVFDLEdBQUcsQ0FBQ0csb0JBQW9CLElBQUk7UUFDcEQ7UUFDQXBCLDJFQUFXQSxDQUFDO1lBQ1ZxQixNQUFNO1lBQ05DLGFBQWE7Z0JBQ1hoQixPQUFPO29CQUFFaUIsT0FBTztvQkFBU0MsTUFBTTtnQkFBUTtnQkFDdkNoQixVQUFVO29CQUFFZSxPQUFPO29CQUFZQyxNQUFNO2dCQUFXO1lBQ2xEO1lBQ0EsTUFBTUMsV0FBVUgsV0FBVztnQkFDekIsTUFBTUksU0FBU3RCLGtCQUFrQnVCLFNBQVMsQ0FBQ0w7Z0JBQzNDLElBQUksQ0FBQ0ksT0FBT0UsT0FBTyxFQUFFLE9BQU87Z0JBRTVCLE1BQU1DLE9BQU8sTUFBTTFCLDREQUFtQkEsQ0FBQ3VCLE9BQU9JLElBQUksQ0FBQ3hCLEtBQUssRUFBRW9CLE9BQU9JLElBQUksQ0FBQ3RCLFFBQVE7Z0JBQzlFLElBQUksQ0FBQ3FCLE1BQU0sT0FBTztnQkFFbEIsT0FBTztvQkFBRUUsSUFBSUYsS0FBS0UsRUFBRTtvQkFBRVYsTUFBTVEsS0FBS1IsSUFBSTtvQkFBRWYsT0FBT3VCLEtBQUt2QixLQUFLO2dCQUFDO1lBQzNEO1FBQ0Y7S0FDRDtJQUNEMEIsT0FBTztRQUNMcEIsUUFBUTtRQUNScUIsU0FBUztRQUNUQyxPQUFPO0lBQ1Q7SUFDQUMsV0FBVztRQUNULE1BQU1DLEtBQUksRUFBRUMsS0FBSyxFQUFFUixJQUFJLEVBQUU7WUFDdkIsSUFBSUEsTUFBTTtnQkFDUlEsTUFBTU4sRUFBRSxHQUFHRixLQUFLRSxFQUFFO2dCQUNsQk0sTUFBTWhCLElBQUksR0FBR1EsS0FBS1IsSUFBSTtnQkFDdEJnQixNQUFNL0IsS0FBSyxHQUFHdUIsS0FBS3ZCLEtBQUs7WUFDMUI7WUFDQSxPQUFPK0I7UUFDVDtRQUNBLE1BQU1DLFNBQVEsRUFBRUEsT0FBTyxFQUFFRCxLQUFLLEVBQUU7WUFDOUIsSUFBSUEsU0FBU0MsUUFBUVQsSUFBSSxFQUFFO2dCQUN6QlMsUUFBUVQsSUFBSSxDQUFDRSxFQUFFLEdBQUdNLE1BQU1OLEVBQUU7Z0JBQzFCTyxRQUFRVCxJQUFJLENBQUNSLElBQUksR0FBR2dCLE1BQU1oQixJQUFJO2dCQUM5QmlCLFFBQVFULElBQUksQ0FBQ3ZCLEtBQUssR0FBRytCLE1BQU0vQixLQUFLO1lBQ2xDO1lBQ0EsT0FBT2dDO1FBQ1Q7SUFDRjtJQUNBQSxTQUFTO1FBQUVDLFVBQVU7SUFBTTtJQUMzQkMsUUFBUXhCLFFBQVFDLEdBQUcsQ0FBQ3dCLGVBQWUsSUFBSTtBQUN6QyxHQUFFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbnV0cmlwbGFuLy4vbGliL2F1dGgudHM/YmY3ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTmV4dEF1dGggZnJvbSAnbmV4dC1hdXRoJ1xuaW1wb3J0IENyZWRlbnRpYWxzIGZyb20gJ25leHQtYXV0aC9wcm92aWRlcnMvY3JlZGVudGlhbHMnXG5pbXBvcnQgR29vZ2xlIGZyb20gJ25leHQtYXV0aC9wcm92aWRlcnMvZ29vZ2xlJ1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCdcbmltcG9ydCB7IHZhbGlkYXRlQ3JlZGVudGlhbHMsIGdldFVzZXJCeUlkIH0gZnJvbSAnQC9saWIvZGInXG5cbmNvbnN0IGNyZWRlbnRpYWxzU2NoZW1hID0gei5vYmplY3Qoe1xuICBlbWFpbDogei5zdHJpbmcoKS5lbWFpbCgpLFxuICBwYXNzd29yZDogei5zdHJpbmcoKS5taW4oNiksXG59KVxuXG5leHBvcnQgY29uc3QgeyBoYW5kbGVycywgYXV0aCwgc2lnbkluLCBzaWduT3V0IH0gPSBOZXh0QXV0aCh7XG4gIHByb3ZpZGVyczogW1xuICAgIEdvb2dsZSh7XG4gICAgICBjbGllbnRJZDogcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9JRCA/PyAnJyxcbiAgICAgIGNsaWVudFNlY3JldDogcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9TRUNSRVQgPz8gJycsXG4gICAgfSksXG4gICAgQ3JlZGVudGlhbHMoe1xuICAgICAgbmFtZTogJ2NyZWRlbnRpYWxzJyxcbiAgICAgIGNyZWRlbnRpYWxzOiB7XG4gICAgICAgIGVtYWlsOiB7IGxhYmVsOiAnRW1haWwnLCB0eXBlOiAnZW1haWwnIH0sXG4gICAgICAgIHBhc3N3b3JkOiB7IGxhYmVsOiAnUGFzc3dvcmQnLCB0eXBlOiAncGFzc3dvcmQnIH0sXG4gICAgICB9LFxuICAgICAgYXN5bmMgYXV0aG9yaXplKGNyZWRlbnRpYWxzKSB7XG4gICAgICAgIGNvbnN0IHBhcnNlZCA9IGNyZWRlbnRpYWxzU2NoZW1hLnNhZmVQYXJzZShjcmVkZW50aWFscylcbiAgICAgICAgaWYgKCFwYXJzZWQuc3VjY2VzcykgcmV0dXJuIG51bGxcblxuICAgICAgICBjb25zdCB1c2VyID0gYXdhaXQgdmFsaWRhdGVDcmVkZW50aWFscyhwYXJzZWQuZGF0YS5lbWFpbCwgcGFyc2VkLmRhdGEucGFzc3dvcmQpXG4gICAgICAgIGlmICghdXNlcikgcmV0dXJuIG51bGxcblxuICAgICAgICByZXR1cm4geyBpZDogdXNlci5pZCwgbmFtZTogdXNlci5uYW1lLCBlbWFpbDogdXNlci5lbWFpbCB9XG4gICAgICB9LFxuICAgIH0pLFxuICBdLFxuICBwYWdlczoge1xuICAgIHNpZ25JbjogJy9zaWduLWluJyxcbiAgICBuZXdVc2VyOiAnL3NpZ24tdXAnLFxuICAgIGVycm9yOiAnL3NpZ24taW4nLFxuICB9LFxuICBjYWxsYmFja3M6IHtcbiAgICBhc3luYyBqd3QoeyB0b2tlbiwgdXNlciB9KSB7XG4gICAgICBpZiAodXNlcikge1xuICAgICAgICB0b2tlbi5pZCA9IHVzZXIuaWRcbiAgICAgICAgdG9rZW4ubmFtZSA9IHVzZXIubmFtZVxuICAgICAgICB0b2tlbi5lbWFpbCA9IHVzZXIuZW1haWxcbiAgICAgIH1cbiAgICAgIHJldHVybiB0b2tlblxuICAgIH0sXG4gICAgYXN5bmMgc2Vzc2lvbih7IHNlc3Npb24sIHRva2VuIH0pIHtcbiAgICAgIGlmICh0b2tlbiAmJiBzZXNzaW9uLnVzZXIpIHtcbiAgICAgICAgc2Vzc2lvbi51c2VyLmlkID0gdG9rZW4uaWQgYXMgc3RyaW5nXG4gICAgICAgIHNlc3Npb24udXNlci5uYW1lID0gdG9rZW4ubmFtZSBhcyBzdHJpbmdcbiAgICAgICAgc2Vzc2lvbi51c2VyLmVtYWlsID0gdG9rZW4uZW1haWwgYXMgc3RyaW5nXG4gICAgICB9XG4gICAgICByZXR1cm4gc2Vzc2lvblxuICAgIH0sXG4gIH0sXG4gIHNlc3Npb246IHsgc3RyYXRlZ3k6ICdqd3QnIH0sXG4gIHNlY3JldDogcHJvY2Vzcy5lbnYuTkVYVEFVVEhfU0VDUkVUIHx8ICdkZXYtc2VjcmV0LXJlcGxhY2UtaW4tcHJvZHVjdGlvbicsXG59KVxuIl0sIm5hbWVzIjpbIk5leHRBdXRoIiwiQ3JlZGVudGlhbHMiLCJHb29nbGUiLCJ6IiwidmFsaWRhdGVDcmVkZW50aWFscyIsImNyZWRlbnRpYWxzU2NoZW1hIiwib2JqZWN0IiwiZW1haWwiLCJzdHJpbmciLCJwYXNzd29yZCIsIm1pbiIsImhhbmRsZXJzIiwiYXV0aCIsInNpZ25JbiIsInNpZ25PdXQiLCJwcm92aWRlcnMiLCJjbGllbnRJZCIsInByb2Nlc3MiLCJlbnYiLCJHT09HTEVfQ0xJRU5UX0lEIiwiY2xpZW50U2VjcmV0IiwiR09PR0xFX0NMSUVOVF9TRUNSRVQiLCJuYW1lIiwiY3JlZGVudGlhbHMiLCJsYWJlbCIsInR5cGUiLCJhdXRob3JpemUiLCJwYXJzZWQiLCJzYWZlUGFyc2UiLCJzdWNjZXNzIiwidXNlciIsImRhdGEiLCJpZCIsInBhZ2VzIiwibmV3VXNlciIsImVycm9yIiwiY2FsbGJhY2tzIiwiand0IiwidG9rZW4iLCJzZXNzaW9uIiwic3RyYXRlZ3kiLCJzZWNyZXQiLCJORVhUQVVUSF9TRUNSRVQiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/db.ts":
/*!*******************!*\
  !*** ./lib/db.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getUserByEmail: () => (/* binding */ getUserByEmail),\n/* harmony export */   getUserById: () => (/* binding */ getUserById),\n/* harmony export */   registerUser: () => (/* binding */ registerUser),\n/* harmony export */   validateCredentials: () => (/* binding */ validateCredentials)\n/* harmony export */ });\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! bcryptjs */ \"(rsc)/./node_modules/bcryptjs/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(bcryptjs__WEBPACK_IMPORTED_MODULE_0__);\n\n// ═══════════════════════════════════════════\n//   IN-MEMORY USER STORE (Demo / Hackathon)\n//   Replace with Prisma + DB in production\n// ═══════════════════════════════════════════\nconst users = new Map();\n// Pre-seed a demo user for judges\nasync function seedDemoUser() {\n    const hashedPassword = await bcryptjs__WEBPACK_IMPORTED_MODULE_0___default().hash(\"Demo123!\", 10);\n    const demoUser = {\n        id: \"demo-user-001\",\n        name: \"Alex Johnson\",\n        email: \"demo@nutriplan.app\",\n        hashedPassword,\n        goal: \"maintain\",\n        age: 28,\n        weight: 75,\n        height: 178,\n        gender: \"male\",\n        createdAt: new Date()\n    };\n    users.set(demoUser.email, demoUser);\n}\n// Seed on module load\nseedDemoUser();\nasync function getUserByEmail(email) {\n    return users.get(email.toLowerCase()) || null;\n}\nasync function getUserById(id) {\n    for (const user of users.values()){\n        if (user.id === id) return user;\n    }\n    return null;\n}\nasync function registerUser(data) {\n    const existing = await getUserByEmail(data.email);\n    if (existing) throw new Error(\"User already exists\");\n    const hashedPassword = await bcryptjs__WEBPACK_IMPORTED_MODULE_0___default().hash(data.password, 10);\n    const user = {\n        id: `user-${Date.now()}-${Math.random().toString(36).slice(2)}`,\n        name: data.name,\n        email: data.email.toLowerCase(),\n        hashedPassword,\n        goal: data.goal || \"maintain\",\n        age: data.age,\n        weight: data.weight,\n        height: data.height,\n        gender: data.gender || \"male\",\n        createdAt: new Date()\n    };\n    users.set(user.email, user);\n    return {\n        id: user.id,\n        name: user.name,\n        email: user.email\n    };\n}\nasync function validateCredentials(email, password) {\n    const user = await getUserByEmail(email);\n    if (!user) return null;\n    const match = await bcryptjs__WEBPACK_IMPORTED_MODULE_0___default().compare(password, user.hashedPassword);\n    if (!match) return null;\n    return {\n        id: user.id,\n        name: user.name,\n        email: user.email\n    };\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQTZCO0FBRzdCLDhDQUE4QztBQUM5Qyw0Q0FBNEM7QUFDNUMsMkNBQTJDO0FBQzNDLDhDQUE4QztBQUU5QyxNQUFNQyxRQUFRLElBQUlDO0FBRWxCLGtDQUFrQztBQUNsQyxlQUFlQztJQUNiLE1BQU1DLGlCQUFpQixNQUFNSixvREFBVyxDQUFDLFlBQVk7SUFDckQsTUFBTU0sV0FBOEM7UUFDbERDLElBQUk7UUFDSkMsTUFBTTtRQUNOQyxPQUFPO1FBQ1BMO1FBQ0FNLE1BQU07UUFDTkMsS0FBSztRQUNMQyxRQUFRO1FBQ1JDLFFBQVE7UUFDUkMsUUFBUTtRQUNSQyxXQUFXLElBQUlDO0lBQ2pCO0lBQ0FmLE1BQU1nQixHQUFHLENBQUNYLFNBQVNHLEtBQUssRUFBRUg7QUFDNUI7QUFFQSxzQkFBc0I7QUFDdEJIO0FBRU8sZUFBZWUsZUFBZVQsS0FBYTtJQUNoRCxPQUFPUixNQUFNa0IsR0FBRyxDQUFDVixNQUFNVyxXQUFXLE9BQU87QUFDM0M7QUFFTyxlQUFlQyxZQUFZZCxFQUFVO0lBQzFDLEtBQUssTUFBTWUsUUFBUXJCLE1BQU1zQixNQUFNLEdBQUk7UUFDakMsSUFBSUQsS0FBS2YsRUFBRSxLQUFLQSxJQUFJLE9BQU9lO0lBQzdCO0lBQ0EsT0FBTztBQUNUO0FBRU8sZUFBZUUsYUFBYUMsSUFTbEM7SUFDQyxNQUFNQyxXQUFXLE1BQU1SLGVBQWVPLEtBQUtoQixLQUFLO0lBQ2hELElBQUlpQixVQUFVLE1BQU0sSUFBSUMsTUFBTTtJQUU5QixNQUFNdkIsaUJBQWlCLE1BQU1KLG9EQUFXLENBQUN5QixLQUFLRyxRQUFRLEVBQUU7SUFDeEQsTUFBTU4sT0FBMEM7UUFDOUNmLElBQUksQ0FBQyxLQUFLLEVBQUVTLEtBQUthLEdBQUcsR0FBRyxDQUFDLEVBQUVDLEtBQUtDLE1BQU0sR0FBR0MsUUFBUSxDQUFDLElBQUlDLEtBQUssQ0FBQyxHQUFHLENBQUM7UUFDL0R6QixNQUFNaUIsS0FBS2pCLElBQUk7UUFDZkMsT0FBT2dCLEtBQUtoQixLQUFLLENBQUNXLFdBQVc7UUFDN0JoQjtRQUNBTSxNQUFNLEtBQU1BLElBQUksSUFBcUI7UUFDckNDLEtBQUtjLEtBQUtkLEdBQUc7UUFDYkMsUUFBUWEsS0FBS2IsTUFBTTtRQUNuQkMsUUFBUVksS0FBS1osTUFBTTtRQUNuQkMsUUFBUSxLQUFNQSxNQUFNLElBQXVCO1FBQzNDQyxXQUFXLElBQUlDO0lBQ2pCO0lBQ0FmLE1BQU1nQixHQUFHLENBQUNLLEtBQUtiLEtBQUssRUFBRWE7SUFDdEIsT0FBTztRQUFFZixJQUFJZSxLQUFLZixFQUFFO1FBQUVDLE1BQU1jLEtBQUtkLElBQUk7UUFBRUMsT0FBT2EsS0FBS2IsS0FBSztJQUFDO0FBQzNEO0FBRU8sZUFBZXlCLG9CQUFvQnpCLEtBQWEsRUFBRW1CLFFBQWdCO0lBQ3ZFLE1BQU1OLE9BQU8sTUFBTUosZUFBZVQ7SUFDbEMsSUFBSSxDQUFDYSxNQUFNLE9BQU87SUFDbEIsTUFBTWEsUUFBUSxNQUFNbkMsdURBQWMsQ0FBQzRCLFVBQVVOLEtBQUtsQixjQUFjO0lBQ2hFLElBQUksQ0FBQytCLE9BQU8sT0FBTztJQUNuQixPQUFPO1FBQUU1QixJQUFJZSxLQUFLZixFQUFFO1FBQUVDLE1BQU1jLEtBQUtkLElBQUk7UUFBRUMsT0FBT2EsS0FBS2IsS0FBSztJQUFDO0FBQzNEIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbnV0cmlwbGFuLy4vbGliL2RiLnRzPzFkZjAiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGJjcnlwdCBmcm9tICdiY3J5cHRqcydcbmltcG9ydCB7IFVzZXIgfSBmcm9tICdAL3R5cGVzJ1xuXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbi8vICAgSU4tTUVNT1JZIFVTRVIgU1RPUkUgKERlbW8gLyBIYWNrYXRob24pXG4vLyAgIFJlcGxhY2Ugd2l0aCBQcmlzbWEgKyBEQiBpbiBwcm9kdWN0aW9uXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuY29uc3QgdXNlcnMgPSBuZXcgTWFwPHN0cmluZywgVXNlciAmIHsgaGFzaGVkUGFzc3dvcmQ6IHN0cmluZyB9PigpXG5cbi8vIFByZS1zZWVkIGEgZGVtbyB1c2VyIGZvciBqdWRnZXNcbmFzeW5jIGZ1bmN0aW9uIHNlZWREZW1vVXNlcigpIHtcbiAgY29uc3QgaGFzaGVkUGFzc3dvcmQgPSBhd2FpdCBiY3J5cHQuaGFzaCgnRGVtbzEyMyEnLCAxMClcbiAgY29uc3QgZGVtb1VzZXI6IFVzZXIgJiB7IGhhc2hlZFBhc3N3b3JkOiBzdHJpbmcgfSA9IHtcbiAgICBpZDogJ2RlbW8tdXNlci0wMDEnLFxuICAgIG5hbWU6ICdBbGV4IEpvaG5zb24nLFxuICAgIGVtYWlsOiAnZGVtb0BudXRyaXBsYW4uYXBwJyxcbiAgICBoYXNoZWRQYXNzd29yZCxcbiAgICBnb2FsOiAnbWFpbnRhaW4nLFxuICAgIGFnZTogMjgsXG4gICAgd2VpZ2h0OiA3NSxcbiAgICBoZWlnaHQ6IDE3OCxcbiAgICBnZW5kZXI6ICdtYWxlJyxcbiAgICBjcmVhdGVkQXQ6IG5ldyBEYXRlKCksXG4gIH1cbiAgdXNlcnMuc2V0KGRlbW9Vc2VyLmVtYWlsLCBkZW1vVXNlcilcbn1cblxuLy8gU2VlZCBvbiBtb2R1bGUgbG9hZFxuc2VlZERlbW9Vc2VyKClcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVzZXJCeUVtYWlsKGVtYWlsOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHVzZXJzLmdldChlbWFpbC50b0xvd2VyQ2FzZSgpKSB8fCBudWxsXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRVc2VyQnlJZChpZDogc3RyaW5nKSB7XG4gIGZvciAoY29uc3QgdXNlciBvZiB1c2Vycy52YWx1ZXMoKSkge1xuICAgIGlmICh1c2VyLmlkID09PSBpZCkgcmV0dXJuIHVzZXJcbiAgfVxuICByZXR1cm4gbnVsbFxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVnaXN0ZXJVc2VyKGRhdGE6IHtcbiAgbmFtZTogc3RyaW5nXG4gIGVtYWlsOiBzdHJpbmdcbiAgcGFzc3dvcmQ6IHN0cmluZ1xuICBnb2FsPzogc3RyaW5nXG4gIGFnZT86IG51bWJlclxuICB3ZWlnaHQ/OiBudW1iZXJcbiAgaGVpZ2h0PzogbnVtYmVyXG4gIGdlbmRlcj86IHN0cmluZ1xufSkge1xuICBjb25zdCBleGlzdGluZyA9IGF3YWl0IGdldFVzZXJCeUVtYWlsKGRhdGEuZW1haWwpXG4gIGlmIChleGlzdGluZykgdGhyb3cgbmV3IEVycm9yKCdVc2VyIGFscmVhZHkgZXhpc3RzJylcblxuICBjb25zdCBoYXNoZWRQYXNzd29yZCA9IGF3YWl0IGJjcnlwdC5oYXNoKGRhdGEucGFzc3dvcmQsIDEwKVxuICBjb25zdCB1c2VyOiBVc2VyICYgeyBoYXNoZWRQYXNzd29yZDogc3RyaW5nIH0gPSB7XG4gICAgaWQ6IGB1c2VyLSR7RGF0ZS5ub3coKX0tJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyKX1gLFxuICAgIG5hbWU6IGRhdGEubmFtZSxcbiAgICBlbWFpbDogZGF0YS5lbWFpbC50b0xvd2VyQ2FzZSgpLFxuICAgIGhhc2hlZFBhc3N3b3JkLFxuICAgIGdvYWw6IChkYXRhLmdvYWwgYXMgVXNlclsnZ29hbCddKSB8fCAnbWFpbnRhaW4nLFxuICAgIGFnZTogZGF0YS5hZ2UsXG4gICAgd2VpZ2h0OiBkYXRhLndlaWdodCxcbiAgICBoZWlnaHQ6IGRhdGEuaGVpZ2h0LFxuICAgIGdlbmRlcjogKGRhdGEuZ2VuZGVyIGFzIFVzZXJbJ2dlbmRlciddKSB8fCAnbWFsZScsXG4gICAgY3JlYXRlZEF0OiBuZXcgRGF0ZSgpLFxuICB9XG4gIHVzZXJzLnNldCh1c2VyLmVtYWlsLCB1c2VyKVxuICByZXR1cm4geyBpZDogdXNlci5pZCwgbmFtZTogdXNlci5uYW1lLCBlbWFpbDogdXNlci5lbWFpbCB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB2YWxpZGF0ZUNyZWRlbnRpYWxzKGVtYWlsOiBzdHJpbmcsIHBhc3N3b3JkOiBzdHJpbmcpIHtcbiAgY29uc3QgdXNlciA9IGF3YWl0IGdldFVzZXJCeUVtYWlsKGVtYWlsKVxuICBpZiAoIXVzZXIpIHJldHVybiBudWxsXG4gIGNvbnN0IG1hdGNoID0gYXdhaXQgYmNyeXB0LmNvbXBhcmUocGFzc3dvcmQsIHVzZXIuaGFzaGVkUGFzc3dvcmQpXG4gIGlmICghbWF0Y2gpIHJldHVybiBudWxsXG4gIHJldHVybiB7IGlkOiB1c2VyLmlkLCBuYW1lOiB1c2VyLm5hbWUsIGVtYWlsOiB1c2VyLmVtYWlsIH1cbn1cbiJdLCJuYW1lcyI6WyJiY3J5cHQiLCJ1c2VycyIsIk1hcCIsInNlZWREZW1vVXNlciIsImhhc2hlZFBhc3N3b3JkIiwiaGFzaCIsImRlbW9Vc2VyIiwiaWQiLCJuYW1lIiwiZW1haWwiLCJnb2FsIiwiYWdlIiwid2VpZ2h0IiwiaGVpZ2h0IiwiZ2VuZGVyIiwiY3JlYXRlZEF0IiwiRGF0ZSIsInNldCIsImdldFVzZXJCeUVtYWlsIiwiZ2V0IiwidG9Mb3dlckNhc2UiLCJnZXRVc2VyQnlJZCIsInVzZXIiLCJ2YWx1ZXMiLCJyZWdpc3RlclVzZXIiLCJkYXRhIiwiZXhpc3RpbmciLCJFcnJvciIsInBhc3N3b3JkIiwibm93IiwiTWF0aCIsInJhbmRvbSIsInRvU3RyaW5nIiwic2xpY2UiLCJ2YWxpZGF0ZUNyZWRlbnRpYWxzIiwibWF0Y2giLCJjb21wYXJlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/db.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@auth","vendor-chunks/zod","vendor-chunks/jose","vendor-chunks/oauth4webapi","vendor-chunks/bcryptjs","vendor-chunks/next-auth","vendor-chunks/preact","vendor-chunks/preact-render-to-string","vendor-chunks/@panva","vendor-chunks/formdata-node","vendor-chunks/@anthropic-ai","vendor-chunks/form-data-encoder","vendor-chunks/whatwg-url","vendor-chunks/agentkeepalive","vendor-chunks/tr46","vendor-chunks/node-fetch","vendor-chunks/webidl-conversions","vendor-chunks/web-streams-polyfill","vendor-chunks/ms","vendor-chunks/humanize-ms","vendor-chunks/event-target-shim","vendor-chunks/abort-controller"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fchat%2Froute&page=%2Fapi%2Fchat%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fchat%2Froute.ts&appDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CFull_Stack%20Dev%5CAI%20Projects%5CNutriPlan&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();