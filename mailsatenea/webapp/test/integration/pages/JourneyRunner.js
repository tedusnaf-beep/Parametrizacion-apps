sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/redeia/parametrizacion/mailsatenea/test/integration/pages/MailsAteneaList",
	"com/redeia/parametrizacion/mailsatenea/test/integration/pages/MailsAteneaObjectPage"
], function (JourneyRunner, MailsAteneaList, MailsAteneaObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/redeia/parametrizacion/mailsatenea') + '/test/flp.html#app-preview',
        pages: {
			onTheMailsAteneaList: MailsAteneaList,
			onTheMailsAteneaObjectPage: MailsAteneaObjectPage
        },
        async: true
    });

    return runner;
});

