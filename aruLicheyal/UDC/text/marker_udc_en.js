window.MARKER_DATABASE = window.MARKER_DATABASE || {};
window.mergeLanguageTexts = function () {
    const text_bundle_en = {
        'UDC.0.steps': {
            1: "🙏 SrimathE Raamaanujaaya nama:"
        },
        'UDC.1.steps': {
            1: "atha goṣṭhīṃ gariṣṭhānām * adhiṣṭhāya sumedhasām *** vākyālaṅkṛtivākyānāṃ * vyākhyātāraṃ namāmi tam",
            2: "sāyantanaṃ tataḥ kṛtvā * samyagārādhanaṃ hareḥ *** svairālāpaiḥ śubhaiśśrotṝn * nandayantaṃ namāmi tam",
            3: "tataḥ kanakaparyaṅke * taruṇadyumaṇidyutau *** viśālavimalaślakṣṇa * tuṅgatūlāsanojjvale",
            4: "samagrasaurabhodgāra * nirantaradigantare *** sopadhāne sukhāsīnaṃ * sukumāre varāsane",
            5: "unmīlatpadmagarbhadyutitalamupari * kṣīrasaṅghātagauraṃ * rākācandraprakāśapracura * nakhamaṇidyotavidyotamānam *** aṅgulyagreṣu kiñcin * natamatimṛdulaṃ ramyajāmātṛyogī * divyaṃ tvatpādayugmaṃ * diśatu śirasi me deśikendro dayāluḥ",
            6: "tvaṃ me bandhustvamasi janakas * tvaṃ sakhā deśikastvaṃ * vidyā vṛttaṃ sukṛtamatulaṃ * vittamapyuttamaṃ tvam *** ātmā śeṣī bhavasi bhagavan * nāntaraśśāsitā tvaṃ * yadvā sarvaṃ varavaramune! * yadyadātmānurūpam",
            7: "agre paścādupari parito * bhūtalaṃ pārśvato me * maulau vaktre vapuṣi sakale * mānasāmbhoruhe ca *** darśaṃdarśaṃ varavaramune * divyamaṅghridvayaṃ te * nityaṃ majjannamṛtajaladhau * nistareyaṃ bhavābdhim",
            8: "karmādhīne vapuṣi kumatiḥ * kalpayannātmabhāvaṃ * duḥkhe magnaḥ kimiti suciraṃ * dūyate jantureṣaḥ *** sarvam tyaktvā varavaramune! * saṃprati tvatprasādādd * Divyaṃ prāptustava padayugaṃ * dehi me suprabhātam",
            9: "yā yā vṛttirmanasi mama sā * jāyatāṃ saṃsmṛtiste * yo yo jalpassa bhavatu! vibho! * nāmasaṅkīrtanaṃ te *** yā yā ceṣṭā vapuṣi bhagavan! * sā bhavedvandanaṃ te * sarvam bhūyādvaravaramune! * samyagārādhanaṃ te",
            10: "apagatamadamānai * rantimopāyaniṣṭhai: * adhigataparamārthai * rarthakāmānapekṣaiḥ *** nikhilajanasuhṛdbhir * nirjitakrodhalobhai: * varavaramunibhṛtyai * rastu me nityayogaḥ",
            11: "iti stutinibandhena * sūcitasvamanīṣitān *** bhṛtyān premārdrayā dṛṣṭyā * siñcantaṃ cintayāmi tam",
            12: "atha bhṛtyānanujñāpya kṛtvā * cetaśśubhāśraye *** śayanīyaṃ pariṣkṛtya * śayānaṃ saṃsmarāmi tam",
            13: "dinacaryāmimāṃ divyāṃ * ramyajāmātṛyoginaḥ *** bhaktyā nityamanudhyāyan * prāpnoti paramaṃ padam",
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



