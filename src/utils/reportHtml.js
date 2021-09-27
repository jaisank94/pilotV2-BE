const dateFormat = require('dateformat');

String.prototype.capitalize = function () {
    return this.charAt(0).toUpperCase() + this.slice(1);
}

const date_format = (date) => {
    if (date) {
        return dateFormat(new Date(date + date.getTimezoneOffset()), 'mm/dd/yyyy');
    }
    else {
        return '';
    }
}

const checkDate = (date, startDate, endDate) => {
    if (date && startDate && endDate) {
        if (dateFormat(new Date(date + date.getTimezoneOffset()), 'mm/yyyy') >= dateFormat(new Date(startDate), 'mm/yyyy') &&
            dateFormat(new Date(date + date.getTimezoneOffset()), 'mm/yyyy') <= dateFormat(new Date(endDate), 'mm/yyyy'))
            return true;
        else
            return false;
    }
    else
        return true;
}

module.exports = (report) => {

    let img = report.patient.clinic ? report.patient.clinic[0].logo.url : 'https://pilot-logo.s3-us-west-2.amazonaws.com/pdfLogo.jpg';
    let date = date_format(report.patient.dob);

    let pdfReport = `<!doctype html>
    <html lang="en">

    <head>
        <meta charset="utf-8">
    </head>

    <style>
        *,
        ::after,
        ::before {
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
            font-size: 0.4rem;
            font-weight: 400;
            line-height: 1.5;
            color: #212529;
            text-align: left;
        }

        .container {
            padding: 0px 20px;
        }

        .word-col {
            color: #7058A6;
        }

        .header {
            padding: 10px 20px;
            display: -webkit-flex;
            -webkit-justify-content: space-between;
        }

        .logo {
            height: 50px;
        }

        p {
            margin: 5px 0 5px 0;
            word-break: break-all;
        }

        hr{
            margin:0;
        }

        .p-0{
            padding: 0px !important;
        }

        h4 {
            font-size: 0.8rem;
            margin-block-end: 0px !important;
        }

        h2{
            font-size: 0.85rem;
        }
    
        .row {
            display: -webkit-flex;
            display: flex;
            -webkit-flex-wrap: wrap;
            flex-wrap: wrap;
        }
    
        [class^="col-"] {
            position: relative;
            width: 100%;
            padding-right: 15px;
            padding-left: 15px
        }
    
        .col-md-1 {
            -webkit-flex: 0 0 8.333333%;
            max-width: 8.333333%;
        }
    
        .col-md-2 {
            -webkit-flex: 0 0 16.66666%;
            max-width: 16.66666%;
        }
    
        .col-md-3 {
            -webkit-flex: 0 0 25%;
            max-width: 25%;
        }
    
        .col-md-4 {
            -webkit-flex: 0 0 33.333333%;
            max-width: 33.333333%;
        }

        .col-md-5 {
            -webkit-flex: 0 0 41.666667%;
            max-width: 41.666667%;
        }
    
        .col-md-6 {
            -webkit-flex: 0 0 50%;
            max-width: 50%;
        }

        .col-md-7 {
            -webkitflex: 0 0 58.333333%;
            max-width: 58.333333%;
        }
    
        .col-md-8 {
            -webkit-flex: 0 0 66.666667%;
            max-width: 66.666667%;
        }
    
        .col-md-9 {
            -webkit-flex: 0 0 75%;
            max-width: 75%;
        }

        .col-10 {
            -webkit-flex: 0 0 83.333333%;
            max-width: 83.333333%;
        }
    
        .col-md-12 {
            -webkit-flex: 0 0 100%;
            max-width: 100%;
        }

        .mt-40 {
            margin-top: 40px;
        }

        .pd-20 {
            padding: 10px 15px;
        }

        .pb-15{
            padding-bottom:15px;
        }

        .pl-15{
            padding-left:15px;
        }

        .mt-10{
            margin-top:10px;
        }

        .mb-15{
            margin-bottom:15px;
        }

        .info-box {
            color: #000;
            border: 1px solid;
        }

        .b-l {
            border-left: 1px solid
        }
    
        .b-t {
            border-top: 1px solid
        }
    
        .b-r {
            border-right: 1px solid
        }
    
        .b-b {
            border-bottom: 1px solid
        }

        .pr-black {
            background: #000;
        }

        .pd-h-20 {
            padding: 2px 20px;
        }

        .page-break-after{
          page-break-after : always;
        }

        .page-break-before{
            page-break-before: always;
        }

        .page-break-inside{
            page-break-inside : always;
        }

        h4{
            margin: 0 0 10px 0;
        }

        .ph-5{
            padding: 5px 0;
        }

        .pd-10{
            padding:10px;
        }
        
        .mt-1r {
            margin-top: 10px;
        }

        .pre-line{
            white-space: pre-line;
        }

        .no-time{
            font-size:18px;
            text-align:center;
            margin-right:20px;
        }
    </style>

    <body>
        <div class="container">
            <div class="header b-b" id='pageHeader'>
                <h2 class="word-col">Chronic Care Medication Management</h2>
                <img src='${img}' class="logo" alt="">
            </div>

            <div class="info-container">
                <h4 class="m-0">PHI Info</h4>
                <div class="row info-box">
                    <div class="col-md-12 b-b">
                        <p><b class="word-col">Name</b>:
                            ${report.patient.first_name ? report.patient.first_name.capitalize() : ''}
                            ${report.patient.last_name ? report.patient.last_name.capitalize() : ''}
                        </p>
                    </div>
                    <div class="col-md-12 b-b">
                        <p><b class="word-col">Email</b>: ${report.patient.email}</p>
                    </div>
                    <div class="col-md-12 b-b">
                        <p><b class="word-col">Alternate Email</b>: ${report.patient.alt_email}</p>
                    </div>
                    <div class="col-md-12 b-b">
                        <p><b class="word-col">Address</b>: ${report.patient.address}</p>
                    </div>
                    <div class="col-md-4 b-b b-r">
                        <p><b class="word-col">DOB</b>: ${date}</p>
                    </div>
                    <div class="col-md-4 b-b b-r">
                        <p><b class="word-col">Access Code</b>: ${report.patient.access_code}</p>
                    </div>
                    <div class="col-md-4 b-b">
                        <p><b class="word-col">Phone</b>: ${report.patient.phone ? report.patient.phone : ""}</p>
                    </div>
                    <div class="col-md-4 b-r b-b">
                        <p><b class="word-col">Gender</b>: ${report.patient.gender ? report.patient.gender.capitalize() : ''}</p>
                    </div>
                    <div class="col-md-4 b-r b-b">
                        <p><b class="word-col">Weight</b>: ${report.patient.weight ? `${report.patient.weight} Lbs` : ''} </p>
                    </div>
                    <div class="col-md-4 b-b">
                        <p><b class="word-col">Height</b>: ${report.patient.heightFt ? `${report.patient.heightFt}'` : ''} ${report.patient.heightIn ? `${report.patient.heightIn}"` : ''}</p>
                    </div>
                    <div class="col-md-4 b-r">
                        <p><b class="word-col">Insurance Company</b>: ${report.patient.insurance ? report.patient.insurance : ""}</p>
                    </div>
                    <div class="col-md-4 b-r">
                        <p><b class="word-col">Speak's Spanish?</b>: ${report.patient.spanish ? 'Yes' : 'No'}</p>
                    </div>
                </div>
            </div>
            <hr/>`;

    pdfReport = pdfReport + conditions(report.condition_data)

    pdfReport = pdfReport + medications(report.medication_data)

    pdfReport = pdfReport + otc(report.otc_data);

    pdfReport = pdfReport + timeManage(report.time_outputs, report.start_date, report.end_date);

    pdfReport = pdfReport + allergies(report.allergy_reaction);

    pdfReport = pdfReport + concerns(report.concern_data);

    pdfReport = pdfReport + medInteractions(report.interactions_data);

    pdfReport = pdfReport + `
        <div class="mt-40 pd-h-20">
            <h4>Other Notes by Pharmacist</h4>
            <p class="pd-20 info-box pre-line">${report.pharmasist_note ? report.pharmasist_note : 'No notes from pharmacist.'}</p>
        </div>
        <div class="mt-40 pd-h-20">
            <h4>Other Notes by Physician</h4>
            <p class="pd-20 info-box pre-line">${report.physician_note ? report.physician_note : 'No notes from physician.'}</p>
        </div>`;

    pdfReport = pdfReport + `</div></body></html>`;

    return pdfReport;

}

const conditions = (conditionData) => {
    let condition = '';

    let condistionList = conditionData.conditions.concat(conditionData.other_conditions)

    condistionList.sort((a, b) => {
        let fa = a.condition.toLowerCase(),
            fb = b.condition.toLowerCase();

        if (fa < fb) {
            return -1;
        }
        if (fa > fb) {
            return 1;
        }
        return 0;
    });

    for (let i = 0; i < condistionList.length; i++) {
        condition = condition + `
        <div class="row">
            <div class="col-md-4 b-r">
                <p>${condistionList[i].condition ? condistionList[i].condition.capitalize() : ''}</p>
            </div>
            <div class="col-md-4 b-r">
                <p class="pre-line">${condistionList[i].pharmasist_comments}</p>
            </div>
            <div class="col-md-4">
                <p class="pre-line">${condistionList[i].physician_comments}</p>
            </div>
        </div>`;
        if (i != condistionList.length - 1)
            condition = condition + `<hr>`;
    }

    return `<div class="mt-40">
                <h4>Chronic Care Conditions</h4>
                <div class="info-box">
                    <div class="row mt-1r">
                        <div class="col-md-4">
                            <b class="word-col">Condition</b>
                        </div>
                        <div class="col-md-4">
                            <b class="word-col">Pharmacist Comments</b>
                        </div>
                        <div class="col-md-4">
                            <b class="word-col">Physician Comments</b>
                        </div>
                    </div>
                    <hr>
                        ${condition}
                </div>
                <br>
                <div>
                <p class="pre-line">
                    <b class="font">Pharmacist Comment :</b>
                    ${conditionData.pharmasist_comments ? conditionData.pharmasist_comments : ''}
                </p>
                <p class="pre-line">
                    <b class="font">Physician Comment :</b>
                    ${conditionData.physician_comments ? conditionData.physician_comments : ''}
                </p>
            </div>
            </div>
            <hr/>`;
}

const medications = (medData) => {
    let medication = '';
    let otherMedication = '';

    for (let i = medData.med_history.length - 1; i >= 0; i--) {
        medication = medication + `
        <div class="row">
            <div class="col-md-3">
                <p>${medData.med_history[i].drug.brand_name ? medData.med_history[i].drug.brand_name.capitalize() : ''}</p>
            </div>
            <div class="col-md-4">
                <p>${medData.med_history[i].dosage ? `${medData.med_history[i].dosage.capitalize()} - ` : ''}
                     ${medData.med_history[i].directions ? medData.med_history[i].directions.capitalize() : ''}
                </p>
            </div>
            <div class="col-md-3">
                <p>${medData.med_history[i].indication ? medData.med_history[i].indication.capitalize() : ''}</p>
            </div>
            <div class="col-md-2">
                <p>${medData.med_history[i].prescriber ? medData.med_history[i].prescriber.capitalize() : ''}</p>
            </div>
            <div class="col-md-12">
                <p><b class="word-col">Route of Administration : </b> ${medData.med_history[i].route ? medData.med_history[i].route : ''}</p>
            </div>`;
        medication = medication +
            `<div class="col-md-12">
                <p class="pre-line"><b class="word-col">Medication Highlights : </b> ${medData.med_history[i].ai_editable}</p>
            </div>`;
        if (medData.med_history[i].pharmasist_comments) {
            medication = medication +
                `<div class="col-md-12">
                    <p class="pre-line"><b class="word-col">Pharmacist Comment : </b> ${medData.med_history[i].pharmasist_comments}</p>
                </div>`;
        }
        if (medData.med_history[i].physician_comments) {
            medication = medication +
                `<div class="col-md-12 b-b">
                    <p class="pre-line"><b class="word-col">Physician Comment : </b> ${medData.med_history[i].physician_comments}</p>
                </div>
                </div>`;
        }
        else {
            medication = medication +
                `<div class="col-md-12 b-b">
                    </div>
                </div>`;
        }
    }

    for (let i = medData.other_med_history.length - 1; i >= 0; i--) {
        otherMedication = otherMedication + `
        <div class="row">
            <div class="col-md-3">
                <p>${medData.other_med_history[i].drug ? medData.other_med_history[i].drug.capitalize() : ''}</p>
            </div>
            <div class="col-md-4">
                <p>${medData.other_med_history[i].dosage ? `${medData.other_med_history[i].dosage.capitalize()} - ` : ''}
                     ${medData.other_med_history[i].directions ? medData.other_med_history[i].directions.capitalize() : ''}
                </p>
            </div>
            <div class="col-md-3">
                <p>${medData.other_med_history[i].indication ? medData.other_med_history[i].indication.capitalize() : ''}</p>
            </div>
            <div class="col-md-2">
                <p>${medData.other_med_history[i].prescriber ? medData.other_med_history[i].prescriber.capitalize() : ''}</p>
            </div>
            <div class="col-md-12">
                <p><b class="word-col">Route of Administration : </b> ${medData.other_med_history[i].route ? medData.other_med_history[i].route : ''}</p>
            </div>`;
        otherMedication = otherMedication +
            `<div class="col-md-12">
            <p class="pre-line"><b class="word-col">Medication Highlights : </b> ${medData.other_med_history[i].ai_editable}</p>
        </div>`;
        if (medData.other_med_history[i].pharmasist_comments) {
            otherMedication = otherMedication +
                `<div class="col-md-12">
                        <p class="pre-line"><b class="word-col">Pharmacist Comment : </b> ${medData.other_med_history[i].pharmasist_comments}</p>
                    </div>`;
        }
        if (medData.other_med_history[i].physician_comments) {
            otherMedication = otherMedication +
                `<div class="col-md-12 b-b">
                        <p class="pre-line"><b class="word-col">Physician Comment : </b> ${medData.other_med_history[i].physician_comments}</p>
                    </div>
                </div>`;
        }
        else {
            otherMedication = otherMedication +
                `<div class="col-md-12 b-b">
                    </div>
                </div>`;
        }
    }

    return `
        <div class="mt-40 page-break-before">
            <h4>List of Medications</h4>
            <div class="info-box">
                <div class="row mt-1r ">
                    <div class="col-md-3">
                        <b class="word-col">Medication</b>
                    </div>
                    <div class="col-md-4">
                        <b class="word-col">Instructions for use</b>
                    </div>
                    <div class="col-md-3">
                        <b class="word-col">How taken</b>
                    </div>
                    <div class="col-md-2">
                        <b class="word-col">Prescriber</b>
                    </div>
                </div>
                <hr>
                ${medication}
                ${otherMedication}
            </div>
            <br>
                <div>
                <p class="pre-line">
                    <b class="font">Pharmacist Comment :</b>
                    ${medData.pharmasist_comments ? medData.pharmasist_comments : ""}
                </p>
                <p class="pre-line">
                    <b class="font">Physician Comment :</b>
                    ${medData.physician_comments ? medData.physician_comments : ""}
                </p>
            </div>
        </div>
        <hr/>`;

}

const otc = (otcData) => {
    let otc = '';

    // otcData.otc.sort((a, b) => {
    //     let fa = a.drug.toLowerCase(),
    //         fb = b.drug.toLowerCase();

    //     if (fa < fb) {
    //         return -1;
    //     }
    //     if (fa > fb) {
    //         return 1;
    //     }
    //     return 0;
    // });

    for (let i = otcData.otc.length - 1; i >= 0; i--) {
        otc = otc + `
        <div class="row">
            <div class="col-md-3">
                <p>${otcData.otc[i].drug ? otcData.otc[i].drug.capitalize() : ''}</p>
            </div>
            <div class="col-md-4">
                <p>${otcData.otc[i].dosage ? `${otcData.otc[i].dosage.capitalize()} - ` : ''}
                    ${otcData.otc[i].directions ? otcData.otc[i].directions.capitalize() : ''}
                </p>
            </div>
            <div class="col-md-3">
                <p>${otcData.otc[i].indication ? otcData.otc[i].indication.capitalize() : ''}</p>
            </div>
            <div class="col-md-2">
                <p>${otcData.otc[i].prescriber ? otcData.otc[i].prescriber.capitalize() : ''}</p>
            </div>
            <div class="col-md-12">
                <p><b class="word-col">Route of Administration : </b> ${otcData.otc[i].route ? otcData.otc[i].route : ''}</p>
            </div>`;
        otc = otc +
            `<div class="col-md-12">
                <p class="pre-line"><b class="word-col">Medication Highlights : </b> ${otcData.otc[i].ai_editable}</p>
            </div>`;
        if (otcData.otc[i].pharmasist_comments) {
            otc = otc +
                `<div class="col-md-12">
                        <p class="pre-line"><b class="word-col">Pharmacist Comment : </b> ${otcData.otc[i].pharmasist_comments.capitalize()}</p>
                    </div>`;
        }
        if (otcData.otc[i].physician_comments) {
            otc = otc +
                `<div class="col-md-12 b-b">
                        <p class="pre-line"><b class="word-col">Physician Comment : </b> ${otcData.otc[i].physician_comments.capitalize()}</p>
                    </div>
                </div>`;
        }
        else {
            otc = otc +
                `<div class="col-md-12 b-b">
                    </div>
                </div>`;
        }
    }

    return `
    <div class="mt-40 page-break-before">
    <h4>Over the Counter Medications</h4>
    <div class="info-box">
        <div class="row mt-1r ">
            <div class="col-md-3">
                <b class="word-col">Medication</b>
            </div>
            <div class="col-md-4">
                <b class="word-col">Instructions for use</b>
            </div>
            <div class="col-md-3">
                <b class="word-col">How taken</b>
            </div>
            <div class="col-md-2">
                <b class="word-col">Prescriber</b>
            </div>
        </div>
        <hr>
        ${otc}
    </div>
    <br>
        <div>
        <p class="pre-line">
            <b class="font">Pharmacist Comment :</b>
            ${otcData.pharmasist_comments ? otcData.pharmasist_comments : ''}
        </p>
        <p class="pre-line">
            <b class="font">Physician Comment :</b>
            ${otcData.physician_comments ? otcData.physician_comments : ''}
        </p>
    </div>
</div>
<hr/>`;
}

const timeManage = (timeData, startDate, endDate) => {

    let totalTime = 0;

    let timeView = '';

    timeView = timeView + `
    <div class="mt-40 page-break-before">
    <h4>Chronic Care Management Log</h4>
    <div class="row b-t b-l b-r">
                <div class="col-md-3 b-b b-r">
                    <b class="word-col">Event Title</b>
                </div>
                <div class="col-md-2 b-b b-r">
                    <b class="word-col">Date</b>
                </div>
                <div class="col-md-2 b-b b-r">
                    <b class="word-col">Time</b>
                </div>
                <div class="col-md-5 b-b">
                    <b class="word-col">Action/Description</b>
                </div>`;

    if (timeData.length > 0) {
        for (let i = 0; i < timeData[0].sub_date.length; i++) {

            if (checkDate(timeData[0].sub_date[i].date, startDate, endDate)) {
                totalTime += timeData[0].sub_date[i].time ? timeData[0].sub_date[i].time : 0;

                timeView = timeView + `<div class="col-md-3 b-b b-r">
            <p>${timeData[0].sub_date[i].title}</p>
            </div>
            <div class="col-md-2 b-b b-r">
            <p>${date_format(timeData[0].sub_date[i].date)}</p>
            </div>
            <div class="col-md-2 b-b b-r">
            <p>${timeData[0].sub_date[i].time ? timeData[0].sub_date[i].time : 0} min</p>
            </div>
            <div class="col-md-5 b-b">
            <p class="pre-line">${timeData[0].sub_date[i].description}</p>
            </div>`;
            }
        }

        for (let i = 0; i < timeData[1].sub_date.length; i++) {
            if (checkDate(timeData[1].sub_date[i].date, startDate, endDate)) {
                totalTime += timeData[1].sub_date[i].time ? timeData[1].sub_date[i].time : 0;
                timeView = timeView + `<div class="col-md-3 b-b b-r">
            <p>${timeData[1].sub_date[i].title}</p>
            </div>
            <div class="col-md-2 b-b b-r">
            <p>${date_format(timeData[1].sub_date[i].date)}</p>
            </div>
            <div class="col-md-2 b-b b-r">
            <p>${timeData[1].sub_date[i].time ? timeData[1].sub_date[i].time : 1} min</p>
            </div>
            <div class="col-md-5 b-b">
            <p class="pre-line">${timeData[1].sub_date[i].description}</p>
            </div>`;
            }
        }
    }
    else {
        timeView += `<div class="word-col col-md-12 no-time b-b">No timelog data.</div>`
    }

    timeView += `<div class="col-md-12 b-b">
                    <p>MONTHLY CCM TOTAL: ${totalTime} min</p>
                </div>
                </div>`;
    // }


    return timeView;
}

const allergies = (allergiesData) => {
    let allergies = '';

    if (allergiesData.allergy.length == 0)
        allergies = allergies + `<b class="word-col">No Known Allergies</b>`
    else {
        allergiesData.allergy.sort((a, b) => {
            let fa = a.allergy_name.toLowerCase(),
                fb = b.allergy_name.toLowerCase();

            if (fa < fb) {
                return -1;
            }
            if (fa > fb) {
                return 1;
            }
            return 0;
        });
        allergies = allergies + `
        <div class="info-box">
            <div class="row mt-1r ">
                <div class="col-md-4">
                    <b class="word-col">Allergy</b>
                </div>
                <div class="col-md-4">
                    <b class="word-col">Reaction</b>
                </div>
                <div class="col-md-4">
                    <b class="word-col">Other Reaction</b>
                </div>
            </div>
            <hr>`;
        for (let i = 0; i < allergiesData.allergy.length; i++) {
            allergies = allergies + `
        <div class="row">
            <div class="col-md-4 b-r b-b">
            <p>${allergiesData.allergy[i].allergy_name ? allergiesData.allergy[i].allergy_name.capitalize() : ''}</p>
            </div>
            <div class="col-md-4 b-r b-b">
                <p>${allergiesData.allergy[i].reaction}</p>
            </div>
            <div class="col-md-4 b-b">
                <p class="pre-line">${allergiesData.allergy[i].other_reaction ? allergiesData.allergy[i].other_reaction.capitalize() : ''}</p>
            </div>
        </div>`;
            if (i != allergiesData.allergy.length - 1)
                allergies = allergies + `<hr>`;
        }
        allergies = allergies + `</div>`;
    }

    return `<div class="mt-40 page-break-before">
            <h4>Allergies & Reactions</h4>
                ${allergies}
            </div>
            <br>
                <div>
                <p class="pre-line">
                    <b class="font">Pharmacist Comment :</b>
                    ${allergiesData.pharmasist_comments}
                </p>
                <p class="pre-line">
                    <b class="font">Physician Comment :</b>
                    ${allergiesData.physician_comments}
                </p>
            </div>
        </div>
        <hr/>`;

}

const concerns = (concernData) => {
    return ` <div class="mt-40 page-break-before">
        <h4>Self-Reported Concerns</h4>
        <div class="info-box">
            <div class="row mt-1r">
                <div class="col-md-6">
                    <b class="word-col">Self-reported concerns</b>
                </div>
                <div class="col-md-5">
                    <b class="word-col">Additional Concern</b>
                </div>
            </div>
            <hr>
            <div class="row">
                <div class="col-md-6 b-r">
                    <p>${concernData.concern}</p>
                </div>
                <div class="col-md-5">
                    <p>${concernData.additional_concern ? concernData.additional_concern.capitalize() : ''}</p>
                </div>
            </div>
        </div>
        
        <br>
        <div>
            <p class="pre-line">
                <b class="font">Pharmacist Comment :</b>
                ${concernData.pharmasist_comments ? concernData.pharmasist_comments : ''}
            </p>
            <p class="pre-line">
                <b class="font">Physician Comment :</b>
                ${concernData.physician_comments ? concernData.physician_comments : ''}
            </p>
        </div>
    </div>
    <hr/>`;
}

const medInteractions = (interactionData) => {
    let interaction = ` <div class="mt-40 page-break-before">
    <h4>Medication Interactions</h4>`;
    if (interactionData.length > 0) {

        interaction = interaction + `<div class="row b-t b-r b-l">
            <div class="col-md-2 b-r b-b">
                <b class="word-col">Medication Interaction</b>
            </div>
            <div class="col-md-2 b-r b-b">
                <b class="word-col">Adverse Reaction</b>
            </div>
            <div class="col-md-2 b-r b-b">
                <b class="word-col">Severity</b>
            </div>
            <div class="col-md-3 b-r b-b">
                <b class="word-col">Precaution</b>
            </div>
            <div class="col-md-3 b-b">
                <b class="word-col">Management</b>
            </div>`;

        for (let i = 0; i < interactionData.drug_interactions.length; i++) {
            interaction = interaction + `
        <div class="col-md-2 b-r b-b">
            <p>${interactionData.drug_interactions[i].interaction ? interactionData.drug_interactions[i].interaction.capitalize() : ''}</p>
        </div>
        <div class="col-md-2 b-r b-b">
            <p>${interactionData.drug_interactions[i].reaction ? interactionData.drug_interactions[i].reaction.capitalize() : ''}</p>
        </div>
        <div class="col-md-2 b-r b-b">
            <p>${interactionData.drug_interactions[i].severity ? interactionData.drug_interactions[i].severity.capitalize() : ''}</p>
        </div>
        <div class="col-md-3 b-r b-b">
            <p>${interactionData.drug_interactions[i].precaution ? interactionData.drug_interactions[i].precaution.capitalize() : ''}</p>
        </div>
        <div class="col-md-3 b-b">
            <p>${interactionData.drug_interactions[i].management ? interactionData.drug_interactions[i].management.capitalize() : ''}</p>
        </div>`;
        }
    }
    else {
        interaction = interaction + `<div class="word-col mt-40">No Interatction in your medication.</div>`
    }

    interaction = interaction + `</div>
    <br>
        <div>
            <p class="pre-line">
                <b class="font">Pharmacist Comment :</b>
                ${interactionData.pharmasist_comments ? interactionData.pharmasist_comments : ''}
            </p>
            <p class="pre-line">
                <b class="font">Physician Comment :</b>
                ${interactionData.physician_comments ? interactionData.physician_comments : ''}
            </p>
        </div>
    </div>
    <hr/>`;

    return interaction;
}