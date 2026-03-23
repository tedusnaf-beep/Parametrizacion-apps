sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.redeia.parametrizacion.avisosproveedores',
            componentId: 'AvisosProveedoresList',
            contextPath: '/AvisosProveedores'
        },
        CustomPageDefinitions
    );
});