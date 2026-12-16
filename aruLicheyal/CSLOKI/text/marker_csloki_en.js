window.MARKER_DATABASE = window.MARKER_DATABASE || {};
window.mergeLanguageTexts = function () {
    const text_bundle_en = {
        'CSLOKI.0.steps': {
            1: "svādayanniha sarveṣāṃ * trayyantārthaṃ sudurgraham *** stotrayāmāsa yogīndraḥ * taṃ vande yāmunāhvayam"
        },
        'CSLOKI.1.steps': {
            1: "kāntaste puruṣottamaḥ * phaṇipatiḥ śayyāsanaṃ vāhanaṃ * vedātmā vihageśvaro * yavanikā māyā jaganmohinī *** brahmeśādisuravrajaḥ sadayitaḥ * tvaddāsadāsīgaṇaḥ * śrīrityeva ca nāma te bhagavati * brūmaḥ kathaṃ tvāṃ vayam",
            2: "yasyāste mahimānamātmana iva * tvadvallabho'pi prabhuḥ * nālaṃ mātumiyattayā niravadhiṃ * nityānukūlaṃ svataḥ *** tāṃ tvāṃ dāsa iti prapanna iti ca * stoṣyāmyahaṃ nirbhayaḥ * lokaikeśvari lokanāthadayite * dānte dayāṃ te vidan",
            3: "īṣattvatkaruṇānirīkṣaṇasudhā * sandhukṣaṇādrakṣyate * naṣṭaṃ prāktadalābhatastribhuvanaṃ * sampratyanantodayam *** śreyo na hyaravindalocanamanaḥ * kāntāprasādādṛte * saṃsṛtyakṣaravaiṣṇavādhvasu nṛṇāṃ * sambhāvyate karhicit",
            4: "śāntānandamahāvibhūtiparamaṃ * yadbrahma rūpaṃ hareḥ * mūrtaṃ brahma tato'pi tatpriyataraṃ * rūpaṃ yadatyadbhutam *** yānyanyāni yathāsukhaṃ viharato * rūpāṇi sarvāṇi tāni * āhuḥ svairanurūparūpavibhavaiḥ * gāḍhopagūḍhāni te",
            5: "ākāratrayasampannām * aravindanivāsinīm *** aśeṣajagadīśitrīm * vande varadavallabhām"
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



