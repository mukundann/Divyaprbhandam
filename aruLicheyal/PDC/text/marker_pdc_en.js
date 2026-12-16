window.MARKER_DATABASE = window.MARKER_DATABASE || {};
window.mergeLanguageTexts = function () {
    const text_bundle_en = {
        'PDC.0.steps': {
            1: "🙏 saumyajāmātṛyogīndracaraṇāmbujaśaṭpadam *** devarājaguruṃ vande divyajñānapradaṃ śubham",
        },
        'PDC.1.steps': {
            1: "aṅke kaverakanyāyāstuṅge bhuvanamaṅgale *** raṅge dhāmni sukhāsīnaṃ vande varavaraṃ munim",
            2: "mayi praviśati śrīmanmandiraṃ raṅgaśāyinaḥ *** patyuḥ padāmbujaṃ draṣṭumāyāntamavidūrataḥ",
            3: "sudhānidhimiva svairasvīkṛtodagravigraham *** prasannārkapratīkāśaprakāśapariveṣṭitam",
            4: "pārśvataḥ pāṇipadmābhyāṃ parigṛhya bhavatpriyau *** vinyasyantaṃ śanairaṅghrī mṛdulau medinītale",
            5: "āmlānakomalākāramātāmravimalāmbaram *** āpīnavipuloraskamājānubhujabhūṣaṇam",
            6: "mṛṇālatantusantānasaṃsthānadhavalatviṣā *** śobhitaṃ yajñasūtreṇa nābhibimbasanābhinā",
            7: "ambhojabījamālābhirabhijātabhujāntaram *** ūrdhvapuṇḍrairupaśliṣṭamucitasthānalakṣaṇaiḥ",
            8: "kāśmīrakesarastomakaḍārasnigdharociṣā *** kauśeyena samindhānaṃ skandhamūlāvalambinā",
            9: "mantraratnānusandhānasantatasphuritādharam *** tadarthatatvanidhyānasannaddhapulakodgamam",
            10: "smayamānamukhāmbhojaṃ dayamānadṛgañcalam *** mayi prasādapravaṇaṃ madhurodārabhāṣaṇam",
            11: "ātmalābhātparaṃ kiñcidanyannāstīti niścayāt *** aṅgīkartumiva prāptamakiñcanamimaṃ janam",
            12: "bhavantameva nīrandhraṃ paśyanvaśyena cetasā *** mune ! varavara ! svāmin muhustvāmeva kīrtayan",
            13: "tvadanyaviṣayasparśavimukhairakhilendriyaiḥ *** bhaveyaṃ bhavaduḥkhānāmasahyānāmanāspadam",
            14: "paredyuḥ paścime yāme yāminyāssamupasthite *** prabudhya śaraṇaṃ gatvā parāṃ guruparamparām",
            15: "dhyātvā rahasyatritayaṃ tattvayāthātmyadarpaṇam *** paravyūhādikān patyuḥ prakārān praṇidhāya ca",
            16: "tataḥ pratyuṣasi snātvā kṛtvā paurvāhnikīḥ kriyāḥ *** yatīndracaraṇadvandvapravaṇenaiva cetasā",
            17: "atha raṅganidhiṃ samyagabhigamya nijaṃ prabhum *** śrīnidhānaṃ śanaistasya śodhayitvā padadvayam",
            18: "tatastatsannidhistambhamūlabhūtalabhūṣaṇam *** prāṅmukhaṃ sukhamāsīnaṃ prasādamadhurasmitam",
            19: "bhṛtyaiḥ priyahitaikāgraiḥ premapūrvamupāsitam *** tatprārthanānusāreṇa saṃskārān saṃvidhāya me",
            20: "anukampāparīvāhairabhiṣecanapūrvakam *** divyaṃ padadvayaṃ dattvā dīrghaṃ praṇamato mama",
            21: "sākṣātphalaikalakṣyatvapratipattipavitritam *** mantraratnaṃ prayacchantaṃ vande varavaraṃ munim",
            22: "tatassārdhaṃ vinirgatya bhṛtyairnityānapāyibhiḥ *** śrīraṅgamaṅgalaṃ draṣṭuṃ puruṣaṃ bhujageśayam",
            23: "mahatiṃ śrīmati dvāre gopuraṃ caturānanam *** praṇipatya śanairantaḥ praviśantaṃ bhajāmi tam",
            24: "devī godā yatipatiśaṭhadveṣiṇau raṅgaśṛṅgaṃ senānātho vihagavṛṣabhaśśrīnidhissindhukanyā *** bhūmānilāgurujanavṛtaḥ pūruṣaścetyamīṣāmagre nityaṃ varavaramuneraṅghriyugmaṃ prapadye",
            25: "maṅgalāśāsanaṃ kṛtvā tatratatra yathocitam *** dhāmnastasmādviniṣkramya praviśya svaṃ niketanam",
            26: "atha śrīśailanāthāryanāmni śrīmati maṇḍape *** tadaṅghripaṅkajadvandvacchāyāmadhyanivāsinām",
            27: "tattvaṃ divyaprabandhānāṃ sāraṃ saṃsāravairiṇām *** sarasaṃ sarahasyānāṃ vyācakṣāṇaṃ namāmi tam",
            28: "tataḥ svacaraṇāmbhojasparśasampannasaurabhaiḥ *** pāvanairarthinastīrthairbhāvayantaṃ bhajāmi tam",
            29: "ārādhya śrīnidhiṃ paścādanuyāgaṃ vidhāya ca *** prasādapātraṃ māṃ kṛtvā paśyantaṃ bhāvayāmi tam",
            30: "tataścetassamādhāya puruṣe puṣkarekṣaṇe *** uttaṃsitakaradvandvamupaviṣṭamupahvare",
            31: "abjāsanasthamavadātasujātamūrtimāmīlitākṣamanusaṃhitamantraratnam *** ānamramaulibhirupāsitamantaraṅgairnityaṃ muniṃ varवरṃ nibhṛto bhajāmi",
            32: "tataśśubhāśraye tasminnimagnaṃ nibhṛtaṃ manaḥ *** yatīndrapravaṇaṃ kartuṃ yatamānaṃ namāmi tam",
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



