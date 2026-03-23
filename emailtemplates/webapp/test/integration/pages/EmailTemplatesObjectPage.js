sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.redeia.parametrizacion.emailtemplates',
            componentId: 'EmailTemplatesObjectPage',
            contextPath: '/EmailTemplates'
        },
        CustomPageDefinitions
    );
});