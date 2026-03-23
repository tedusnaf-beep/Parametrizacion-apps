sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.redeia.parametrizacion.compradortrabajoterceros',
            componentId: 'CompradorTrabajoTercerosObjectPage',
            contextPath: '/CompradorTrabajoTerceros'
        },
        CustomPageDefinitions
    );
});