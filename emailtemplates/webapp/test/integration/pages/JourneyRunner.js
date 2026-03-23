sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/emailtemplates/test/integration/pages/EmailTemplatesList",
	"com/redeia/parametrizacion/emailtemplates/test/integration/pages/EmailTemplatesObjectPage"
], function (JourneyRunner, EmailTemplatesList, EmailTemplatesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/emailtemplates') + '/test/flp.html#app-preview',
        pages: {
			onTheEmailTemplatesList: EmailTemplatesList,
			onTheEmailTemplatesObjectPage: EmailTemplatesObjectPage
        },
        async: true
    });

    return runner;
});

