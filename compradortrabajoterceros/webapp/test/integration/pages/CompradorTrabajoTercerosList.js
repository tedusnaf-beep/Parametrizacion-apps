sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.redeia.parametrizacion.compradortrabajoterceros',
            componentId: 'CompradorTrabajoTercerosList',
            contextPath: '/CompradorTrabajoTerceros'
        },
        CustomPageDefinitions
    );
});