"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const session_1 = require("./utils/session");
App({
    globalData: {
        apiBaseUrl: 'http://localhost:8080/api',
        token: '',
        user: null,
    },
    onLaunch() {
        (0, session_1.restoreStoredSession)();
    },
    onShow() {
        (0, session_1.restoreStoredSession)();
    },
});
