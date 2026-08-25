"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bindChef = bindChef;
exports.listBoundChefs = listBoundChefs;
exports.getChefMenu = getChefMenu;
const request_1 = require("./request");
function bindChef(bindingCode) {
    return (0, request_1.request)('/diner/bindings', {
        method: 'POST',
        data: { bindingCode },
    });
}
function listBoundChefs() {
    return (0, request_1.request)('/diner/chefs');
}
function getChefMenu(chefId) {
    return (0, request_1.request)(`/diner/chefs/${chefId}/menu`);
}
