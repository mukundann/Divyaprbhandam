window.MARKER_DATABASE = window.MARKER_DATABASE || {};
window.mergeLanguageTexts = function () {
    const text_bundle_en = {
        'DPK.0.steps': {
            1: "yac cakre bhaktanagare * dhāṭīpañcakam uttamam *** rāmānujāryasacchāstraṃ * vande dāśarathiṃ gurum",
            2: "shrIvatsachihna mishrEbhyO nama uktimadhImahE *** yaduktayastrayI kaNThE yAnti manggalasUtratAm ",

        },
        'DPK.1.steps': {
            1: "pAShaNDa dR^imaShaNDa dAvadahanashchArvAka shailAs hani: * bauddhadhvAnta nirAsa vAsarapatirjainebha kaNThIr ava: *** mAyAvAdi bhuja~Ngabha~NgagaruDastraividya chUDAmaNi: * shrIra~Ngeshajayadhvajo vijayate rAmAnujo Syam muni: ",
            2: "pAShaNDaShaNDa girikhaNDana vajradaNDA: * prachChanna bauddha makarAlaya manthadaNDA: *** vedAntasAra sukhadarshana dIpadaNDA: * rAmAnujasya vilasanti munestridaNDA: ",
            3: "chAritroddhAradaNDam chaturanayapathAla~NkriyAketu daNDam * sadvidyA dIpadaNDam sakalakalikathA samhR^ite: kA ladaNDam *** trayyanthAlambadaNDam tribhuvana vijayachChatra sa uvarNadaNDam * dhatte  rAmAnujArya: pratikathaka shiro vajradaNDa m tridaNDam ",
            4: "trayyAmA~NgalyasUtram triyugapadayugArohaNAlambasU tram * sadvidyA dIpasUtram sakalakalikathA samhR^ite: kA lasUtram *** pra~nAsUtram budhAnAm prashamadhanamana: padminI n AlasUtram * rakshAsUtram munInAm jayati yatipatervakshasi bra hmasUtram ",
            5: "pAShaNDa sAgara mahAbaDabA mukhAgni: * shrIra~NgarAja charaNAmbuja mUladAsa: *** shrIviShnNuloka maNimaNDapa mArgadAyI * rAmAnujo vijayate yatirAjarAja: ",
        },
    };

    // Non-destructive runtime merging engine
    for (const key in text_bundle_en) {
        window.MARKER_DATABASE[key] = window.MARKER_DATABASE[key] || [];
        for (const p in text_bundle_en[key]) {
            const idx = parseInt(p) - 1;
            window.MARKER_DATABASE[key][idx] = window.MARKER_DATABASE[key][idx] || { p: parseInt(p) };
            window.MARKER_DATABASE[key][idx]['text'] = window.MARKER_DATABASE[key][idx]['text'] || {};
            window.MARKER_DATABASE[key][idx]['text']['en'] = text_bundle_en[key][p];
        }
    }
};



