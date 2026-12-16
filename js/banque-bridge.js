/* ==========================================================================
   PONT AUTOMATIQUE : BANQUE DE SUJETS (87) & AFFILIATION -> SITE PLACE & ERA
   Genere automatiquement par synchroniser_site_depuis_banque.py
   ========================================================================== */
const BANQUE_META = {"syncedAt": "2026-12-13T16:48:19Z", "totalBanque": 111, "totalGlobe": 16};
const JOURNAL_CDN_IDS = new Set(["1-42pUYH4eH8l79PVkavnqZKvLUnXVdp_", "1-GkFibR3H_sJkbcxsG62noRIjkVCq9ws", "1-YBg50E4jo4LnGZ-IRQAFjURF0yDB2G9", "1-ZtWSvhxj0Cr1eq5z5MnpoNmc5XZQCoc", "1-fsV2LlttcJQgDqjwGQoVFin_8L97tXF", "1080uGkOF65D9IGu6LJUBD8xjOYZnnTPe", "10A_0VyzhunhozW8M-OR1ehkrMwtcgLak", "10ElXJMxamSoaTu4YstatT9dmteabzm6F", "10T4o_gXuRaxEsRPmerucSzgTxeOlb1Q9", "10XiSDxcba-7zOTYdWVzzOWYOpZMU8V9p", "10ZnlJ31mGjFaxMbn3mbQNfyNzCg-1fAd", "10h1A587fXDmMAcGuqJpdpKsmRdV2gADR", "10l5fkpld1z3Ycd7sAlSxsfi_3QJmreFM", "10tooKSMtCIY3DyE0tGQJJNlDZyoGmMx_", "112GzAjr4-fUzrrb7FLa0YvfP5eFlpKr7", "11ISgCD9tpEFi_TnkEF0VvcjjqEzKdejo", "11Or6H5oI9mqFMylVYtgNEg1qpj7UxW3S", "11e1Rb7njBNX6stUB3UvcK7Us8eBbjfBj", "11imXeQPhRPc6PN1Ap0oOeG9R4DeZgBIC", "11weoqBVB2czjZ0mW1_62PXRt3WGIdRVA", "12Uifk35tgXGrRZQegCDwFlT05rKZ4jC9", "12crgjCau6J8mVkgpYmRgtW5PulU805he", "134A_1rNdNfiq3fOzPaIiKmKafVvKKTmK", "13SFv8YmhMLLIhdDH77ViyBDjSDO263AV", "14FDIS4wNHs2qwYs416JND7QIbOE6_1bY", "14KllfuieEQ1CoXGOSrnlbJol11tsRONo", "14NpbLk8cjMZl-u3gimlYNsvWq2OInRro", "14eg_fGvhJiiDuOgRgmsY8HF0X6nQdhWj", "14zTuxZG14OgWBS1PfbtF9k2yinQbmzqV", "158OMVlqLQeI9VrpHgYdQc0rjTD-wBXwt", "15BMvtSPs75zggrYnOMrtbpbWR1J3Ip79", "15DVz33cLLeGdc4FTImOEl74nT5zd2tZd", "15QhE0lPed_kK_AhIMH8YyDCPwZFyiUj1", "15cyospQyElojWNvCV0YS_pyxMFNDX29_", "15vzWdow6hWWXooggCKGJ-VeArFDbkcf5", "163CPZhVjRrZHSZtT-BawKKQp1ZGn5Lz0", "164HzkMBcZq4E2OQjqdQXyEHWybi20pwo", "167BaGjVnUR0wpIkGt1JNaLht8Cs7I5bT", "169GopoXXjgDs0JSZhjfjB6mu2mSoIlhT", "16O4ddTjOO7Q_zG_ZXrDBhSrb-7SfYP2m", "16PSFOKtOS5PhORhbJwRaagtiwNGduVGc", "16YvFqPhYJEHUk_WxGRYuSvq9Mu3R66RN", "16gfMyOAM8uPvl3Otq1HMqo4NlcN7fCtV", "16kOyaOUUCWWApkIHkTmxXoDa1hLVvC_z", "175_XbvLvzKg4tMYIZpNcqSnfsoxYeD1c", "17AD-_dNF0fpks9Hqe3918mQSKZVxjFv7", "17D8Wg8fgYvsDLAb_H5KVpvw6TVc8o7jD", "17THy-ojym03qQ-EC-u_6FOYkxEBvQETP", "17aTNePkyCEcvrWs0UlkrI3yIKITtxGxt", "17bNiBXN_UvP8WqNulp4jSral0PXRZ6en", "17hqAIavzlcJloqfOa3vk5YZO54lev40P", "17yHG96aIhQJotYriTfZBIKXXlPXON0w_", "183kmUmHZku95wagpWy6Y3H_MeW3ogpNL", "186kBxJkD5PZ-puR8tHC5OJML3YHkMbSU", "18UtOXYRe-Z2d5MToM3tRt2vCFc-Tk1Y1", "18xvMV9ctUQxPx4SNKQw_j-T-xkKvFpw_", "194ANhNhvWIiTovP5JHfWrDV_p-jCDf40", "195DdBIBZwq5OR-OA9iyflZKgVK2vtv6Y", "19HOHXg8aZDYcowXP7Yf4eDoLBSz8gm-T", "19Llv0ebV_vIt45gRZykzrTB5a_acAMI8", "19PgaLpQlapVH9uCD9XO_WDLLyfsmJoof", "19bt3R6LLBd5ZkFsGm7K_rPM3Fd1wRrgM", "19cXih3NII2964A_xBcmhnjCpalSSv_gH", "19tkjq4KSOHFLkNDzX_m_Ne1ORJoTTugG", "1A-0pbXcos-im6XiZtIICqtFoGL2mKop2", "1AKsSd8ZEwNzQq3_hlKpM-54XX6ylMSLa", "1AVK9I0TytGc-WLo_jbaOdbzjrnsmuT7m", "1Ap5qNKdUCk_mM_FbDE8-mKGEQzvTqii3", "1ApHMp38NBAHJKGs6um_Z1uv5oPGlDKFJ", "1AsVKMs4g5olNsD_pfY8XuMCC90Otk5mR", "1B7VSz3wd9RWx0AXCOuUglwLlQvAXks0U", "1BAhUa6c8mJqQKMQuEItYLN_UdWVMTgVZ", "1BiqkZze0BRiXP9bJ0rYqJwNOwkrfSc02", "1C6NlhLH5WX1Kh0MgrRv4wjmcxKpf7iDQ", "1CJWLR9dBzAkgkrEUEMR5E-iYM7eRkyYe", "1CbuRpOf0FOfK4R4Zx_umYlIos__vRMIk", "1Cfd-bbWbHxGGKKMr9UJ9u4a5fYoRa7GP", "1ClIRPcYquHaaDgLIn3DkZOUq_zoXH8VJ", "1CnUjEHUmWKwW8CTrFvMDZjH20URvGkAD", "1CqM18ngBlvhTLt3fSaPMRiqQVEbo3UiW", "1D3o717My8Qmn3NY5yvBrJnaeMYXYn6xe", "1DBCHXU5rLmM2M31z--oYq5176Zhts6Ze", "1DHi8-uFFCCSDEbOWScqNzXB8MTyybkOd", "1DOrnHeOFCN8gbOkRS3y-kSGQLK6IoaFz", "1DWIEkNITQUg97pPwVp13e8Nh3WIfOYF6", "1DiY7YcodsKwjpyDmvurzYwBbM29hR9HN", "1DtmfQ_Q4iq560_3J2Ecf-zBHgITjUyEm", "1DzCDc2rmHk87sUbXWbg4wkQN0ty2dkM1", "1E17wx0Pk-K0IVTRqQehAB6geXBqS7rET", "1EOL1hTBRegbdJmHKe9Um4beIHqaC0QN8", "1EcJfaLMY3IP9g0dG7e7mRs4gdTzElPwa", "1EdivpuwqgvQQGSW3KrYYYzaoIDjFgOF2", "1EemRdmfhXD6l_YGTvcfbX-a5UXUA3qVB", "1EtMAwgpxWIZnwekMlesjKSqnT9k-GaZX", "1EvJx5JIGqDqWKzBahiq3IzndNkAKQmgO", "1F6lrgZE_IUDhszibrzvk60PGCfpxNS4E", "1F9Z9ZdJqcQIsnpdUsN-LyO4n0upVufhM", "1FNlS7IdA1mrkem6xS5mLa0QDTS78Q508", "1FgDdj7JOU_ssK_mLEycZp5G77mkUBlzm", "1FgY5HgrH9jKfKzsMGGSNX-7BsVC1hhA2", "1Fj_fAmNC-cnFkUzIFRGJDt4dDtMPApiS", "1GLeFzvDObFvyRzrrVzCoOzKyTCoMevky", "1GT8A0RKhRFFuanb41JLqgECQhVPZtESV", "1G_pJVIcIZanWlzR2McAIrlfCWjuzcHHd", "1Gmh3iZ-e6yHjih7ixTlfBINRU10hRcX8", "1H3kkxlnIIzJjcejPoHAWFALeCIsP-Tem", "1H8EjWIqy8zvlgFD2nAHj6XOlLCUz_3NE", "1H970JS_B8gTA41kN3mo8Sruh8_0lqgpN", "1H9wLp_SQRNBWXcolApS-HSpt5aEx4CYM", "1HAJohfE_h8TJmKbY99PBHyosWBI-rDnJ", "1HovOabf6H0Kesrv0KlmZj_ZsqwKy9EoF", "1Hrb2Y5PRHM-jtMWvG0kQbDtDk4gU8KJE", "1I60OBT3mQReSm5k4YlUzlTFKzeiEd0RF", "1I9kSLb__QYNBZS-cEUmCDGDII-u900Ln", "1IFbFo39mmOpW8gavT_Id-erybhh01tSK", "1IINC0bA8l4BLvQTfoJ3g36yBs82jEGA6", "1IMu4cO9hZXVFqgC9qIIKf0bFAYasidtm", "1ImHdtOAAY0rfQiXMfD9XBBsbJ8s_ckwS", "1Iz5Fex2X4fKd5BI7Qra5uyJ-7JfRBiuo", "1J08Hf3ll2Wg5Ss9Ixu1Z-DcBdnCxgX8h", "1JInZnQSYNohzRG2qB96RlPpmCo17KBwC", "1JTPrFHgFgWC1gHinEFaEikzK-D8VhHiq", "1JWL1up1ozLwvl2bj8EG_fvzDvZ1xcyPv", "1JiCTulI9oNyVt6pTTQhp4CZWHpvBaYyj", "1JouO7XNHXL3DKR2XoIu2C1sPWoApGxj-", "1JuewiRLnUNuufBa3jQT41QY5UIRVlkK_", "1K0Ipd7FGYS7Cds-jzLnKmb5TKKKVu57b", "1K9K4u_GsGYoUUPeL1fzsyCAfYALo__2K", "1KUIjk9V3m6h2pjAHDEEHeL4NpTRUWz4_", "1KWKMMm57ySeZzkY2tjkVl_RTbGueDxap", "1KhEqtvAu3-_oDlUxCZSVo-TMB8RQl3jv", "1LHkgiPQtEGjrft8vKgMVU_zB8sFlhh9x", "1LHrljCujiITqmKeTPSsErjvbOtOp0dbR", "1LITeRTmMwi97rd7ydBnr5ZQsQ9MnocZ4", "1LVjofQoQiBU_lzoubzyXUFe6KHyYdJ9M", "1M6f3qtxJkg0EUKLKQAYviKqegV0GIDB1", "1MC31ximGjj6PCw4ntX199aLKFlhlqQYj", "1MJg_En2FuvIodkPKxDAbSadqTsBeYyB9", "1MK_Y18WPJio6JY1fCaCoIm5i33scgr4Q", "1MYenZ33dkJTPMC4GviGIr0QNuXSJ_mcr", "1M_xPIfgqlYr895vFqp_I5jVdIRHwrwjc", "1MrH3bVkZm7ZrURWI58QKm_UXrzZ8WL0-", "1NMpRnlbYPslmvAIsMaszMZuU8vQnNILb", "1NfA4_qvxmCSMJAdOdw5Mvlfhxl4qkzB6", "1NjqgYvVnJnbYu7ZbDGJP3_x9XaANuA5o", "1NnWm5exkhxzZFouBnS8oAbWliI6QHPWY", "1Og8LtBLdRZpn7er8NW0UDSCwSMFzIxUU", "1OgXzLiipuYL1Uan-y0jDd6F6i5PvrcKS", "1Ooa1uvYHWe4fjA465dcE-JwSxDQdsIcL", "1OqfNGHWY2okky3gq7wpYslzi4qaGEie3", "1P4XXPoosKC6l1TM79oH1ejTGVkzDQqda", "1P4eMC78_srK7DeYbKIZF5Io-aMcuSQjv", "1PBQs43p2Kr2R8rQR0ULJ1RNj4lqtztv7", "1PYF9ywEXITggUzC4e3rQyFQXhrZEpQLE", "1PoCuApiA5LCK5RSOsw91mD9HBjZFGeB2", "1QI-P3MAUGc52qTu67o0-IlhUgCZMiygL", "1QRERkck0F8aMtzJTn6kfv3fR_WgnBteO", "1QbeEdQJEbLNG43PvYr5DSBZ9BMkFkQx0", "1QhdlPzNQ_7QNPTTM7JZZ6AjIWukC1eJX", "1QnvdgiqNfCVisstnqmrHX4W63xWGfBkJ", "1QqJV3F6vYQYTi0z7F6pnYC6eSM1eNiNC", "1R4vcrz1dQs0RzhBdUaB5N1lgJc2ghXJ8", "1R6M_EFm_46wxKbI1zs7VQUY4IMzptj7Z", "1R9vNrchFX-YYxf2kV2wMumeOPMZ9OxTH", "1RA6BqnjL2GB9ZCbcsAvmphzwgTuS9fva", "1RCJmA4_jAi6i32jfecfNe5bZJbeND3s4", "1RCZ8gmafUTNeXgFtRF9jv2CiFp8P_LcJ", "1RIjya6mhPD56WRFVE4qU-10VwNpws5zr", "1RKg8ygKsy8g8lVPo6DwhWnS-RPX-TSRy", "1RNvLP5maymg5BlnJxTInlKD3enR6uS10", "1RRC4JanFcJ_vIjDhf-cI02pJl0Wy9lBw", "1R_j4vPbDlCpoJg7rpwht8-sb5HExzcVY", "1RildLsk6VAU1Jj5MxUDuI44g_R71e9qL", "1SWHxjQKKkS23MgdvC3LbJQf-wy1VGQyZ", "1SXoMw2F-tBInto6uwPlB4FcBP0NFh2UC", "1Sfs098WCH-w_I8JRx6UiGdu9IEVpAXBN", "1Shf6KhuS3VFbD1HkaR8Nhz3T3GsCsTIp", "1SjMu0Dz7E8xOsV-yB9qSc4lyBdrezgoh", "1SpxSJNWxKHCsgU7U2sYUBGghjycgBZTZ", "1SxC5wxRG4QIRfW2pCDGqYu9WmFWBegFz", "1Sy4uqJF_ldLS_jr41Ka9tNei1gmnJe7j", "1TY9_-ZDBjLXQ9LxcW9-a41cO4ljgc2UJ", "1UAItHXMe8MgGIMQyloDN7KLhyNlOAQKf", "1UDQvyhWbHagnpMCZlhj-bAxUiei3CWKX", "1UNllFpD8rIdpMoMLmZXR7eCdz-JoaN8p", "1UY4hP-cpmNfS1EvT0tA_MYeAk-MPhDor", "1UhjaHh8I9n4oPqzFHhikQeSS8PbHYaCN", "1Ukq376hdGJ0cY__R52FsKzzy5V6o_o8X", "1VAAJrpKlhUZ7aRENlom7kus677ZmpxpQ", "1VR2j-4iQ7vytR8vyL0LGENYVVN5bSYu7", "1VlD664cDYRWXaTnpTsNf9UKR86gNZ0Ws", "1WSF459ZqzyKWsSFtvbbV2t2Iv8hcN5ft", "1WXu6W9FlX_UI3cvbIA4Il59CYX2jA7TC", "1WpdJBb-bbNYjzciCIM9EPhaytTNWo5AP", "1Wpic-Px6oECUrmSN0nA-uX88mXpkio8q", "1Wu-hji50aQPdHQ5NcgWmIxWdCeetFLgW", "1WuC_3K8RNZniywU4re5I35QA0dj7qQO1", "1Wx-LUd1_Q8lnv5WvVYXY0OU2iYqFoTT1", "1X2QJeIH-d0xUAvH-PjtvnfvncnxrQPnD", "1XWijUTavbDotuY19NVPlt-72bBZoPiHJ", "1Xa26WzrG82Sr3tzBt4KSbVUo-SP9B9pe", "1Xce8hIgt6zSydbLCLOGWplLEE4EraKmd", "1XuTO2zu0ct4_I-tmlp-Y5JOUQRD7--fe", "1XwByu4VrQSrjZRpY2xc2sSpORZjOhV24", "1Y5vC9nsobUdrHKkN2PGlZhMdp6bCcgGu", "1YIS0YSuADrLxMEvOsHAOOnqPpnCQwzpI", "1YS25NaSusOhD14csx_X3o7pOLV7O94W0", "1YckIaq9izDodDdn0ZRJp22BHbwWyZuP9", "1Z2gUL1wiPJu_nO2iFFj7P3N8BSC4tvRK", "1Z657o90pTykl9XGzdool3CgnlhY73cKk", "1ZEv_2O2BLvpNptNfqeqVDwaPGtGc7rdO", "1ZHQ_BPJdw46eKylTVVZeEa_94DrQw3o6", "1ZvDDup2w6kEM7hpdJFWbTFn_OVS2w9jK", "1Zzsa3hw6O9y7u2RbQlb94TOoo7ODr0dg", "1_9sZzG2nmqAMvurejqCO2qUCgOYxVeUL", "1_ja16R7xsYs9hMN3zaMGTshCj_KYSyFl", "1_wDPamhnMuCJ9fHImCmtNk_m473uD30G", "1a2dpQfbJ8MB_CS4Q7bgjaPKHvovkZ7GK", "1a9xA8mJuWSALa1cRvlvoHKOLG3WoIf2o", "1aF_pI3nUf2mgkskxr7NbIZWOqB9-CK05", "1aIdXMfs9y3M0MmwiyMWXhKEhSn41JGPW", "1aK-onxi_GVSsn5bBe1EkQM-SYQn2jR_b", "1aNo0q3xtVE_nz_YNKCUWNQSIVii_25xO", "1b2qVJ3eULTBdX2zM5SoN1jJC54atOZ6k", "1b6JEsyCcNzDJolOR_80CfGZdoxO3PkcC", "1bBqUdGyYrH_2PlQqVrJZpwEByEqS8IzE", "1bLZjUN06GGnu8zo1oVTXjO6mJRva4QeX", "1b_5D6ShfRMcTddHBCG3lfI1XpYPHv6AN", "1c6EedPBAmMVfoSy2ZXHJSBK0fZwXtBei", "1cUcMiuElWXws6VKbIfOshsN46_WuS7rb", "1cbFiEyEJrw3xrtapCrN0Lp_F0qLGwZE-", "1chy1_thEH1YSpfXr4zP_c-mkXqacSV6R", "1cv5Qrg3GHRfsI96m5faNBIjH6Kl7WHk6", "1cxqUBL77WUeaxw9SEvWo07JI5XhvNdNi", "1dDD70VVKiqc5l7_E3UowEw-cKZrUxti8", "1dYgxC9zYILbYB8EBZ2E6c-U9e6SQxLay", "1dcxpUOMn8xJczU4vY0k6X8OAx40I77S0", "1dpaDzOSYWTizeZplJt896OExld96rcWu", "1ds91_1yGmxCXRyNthIu5yRsF6Es3ntGz", "1e0tqQiH3RlWFR1PKbaBHVKCcvOXCng0a", "1eCenZn0GnYo-E8Afl9rLZWfTIU71Z4Ww", "1eTRXCPu2IRpxeLmS1tE8KY5eifaduDB-", "1eeWoOkyiAcwEFfBMPJ6kIuD_lKrWbUYj", "1f30LX63-rZoQs7httm-ottcV9N6JkHzY", "1f4UzVIDQuMtqa0fCtr94EhRNbeUPDpak", "1fH9jATME9oJriZ1TQhUgQFEZ4byJJvR9", "1fTmbV1JWx5VdmmZmTanTUXUfVdP0Aptr", "1fTrdaeWO9UBsJQ3YG0qhQ9Ltvntv8dWK", "1fx1n9oYEZfH1Q3NEghntYFmlw-g6B1x8", "1fzlbGFAhisBozNTUohM2BJ7_DIUUIFxw", "1g0JluCwYDcvL5DbIlaB0NZrN_n4WIkfJ", "1g2jH-ff_xoQV0TmmWB4XLn31GLoRZa4u", "1g58kB4f-awCFIDn4I0zDDJ-JzuhJ0GzC", "1gKDyr9pPhZMERUz8HzM4F5BNVKgvqlhG", "1gUYY7UIWe_4joQIIgFtArR5D_VY7KR8Q", "1giIeYZ2TtXWJcO5OHCOj-b7XuZOsMeoV", "1gq0mC5gYy9pXzoyHL88qVS6gqyfnZ3dE", "1gqQ26v-Ed1nn--oBnlUVMheixPONEu81", "1h0X69PiH-KJ59Jt8FlNsoFirNehSlYGe", "1hAkOXhd47OQ0gWuoxnmIBe-wapxLNEHZ", "1hBi1aBpI_aYXEMvRGWsWBbEFNKCmnrZh", "1hHqJ58FUt3_66nKMoMRIRqi-KMYthLTb", "1hIo_tLPJZSwjrbRxW-kCjXE51cfNWVMn", "1hJQW57ORjbvq0r2-CDUzb8WE3XJ6aBSp", "1hRFklEHkwW3f4-iO-vP_vw58jwx2rNB9", "1hdLsOj1wAx1OVcU-A7tIhCJqtZSx3evH", "1hgedu2DujYwMfPXJoIMLv2SjAbG5g7Ab", "1hpnt_b4nIPhJ4w-5F7YhHjzlO147WI-7", "1hzdUaOHfBbfWRP-nhnZR553xcFkxjo89", "1iFwadvPm_Tlap-am99STgBzolPyFnAnY", "1iLifiyHwq8r9b1ZIHG_Z9s7kqcJ3HOKM", "1iLpLZ3eNCdmT0xwI4C7XudM1eC41NJ4R", "1iTgNeTnWDT0W2HZM5OLVei14pFp6DRNk", "1ijGN9wv62rWq0mYL8wuU9jCM9Y82GF0d", "1ioqbaCiVkjmwsPSCQZSexqJXdD5VC1UJ", "1irxH6V_AH5zP7XpY4VmcviRbEGtXzTQP", "1j55ZrqEjVkZG5vFgCBL69rV7-u1-N_hm", "1jH7atYzY_ae1yL443HRLjNm_Ie2DYFWH", "1jLAQMso-citcUcYThTlesGzbbh3XsKAm", "1jUcO2TPWn0UXAb66iktbTRPMyTB8AmPp", "1jx7RUdVcZpbrcBYBwJ-pztwZM3p0Rwjd", "1k3K1x9AzoaDyl91svPlWap_rkneLfOGK", "1kIprqz0mPuxwSp5FiSnvsutBiDjsFP3l", "1kenwxR0CZ1WDVV0ohMG8SBeYPnSS6J97", "1knSLjgtgeLG6vqB_8WKDnBN0L3Vwle_T", "1lFAnDRkVbIlemP1iAq3LKR5JHrbaK4p6", "1lN_5tUqrOfQ9OUYpMkq9-XIBFvXFsemT", "1lTami3Hn9NZWZe6CIYenuksK4o4T_EKP", "1lXw_cTBKTruZ0RkYJkej0HBDeabxhGk0", "1l_j6kviV7WPNZMqQWur4G-bvzK6yj21U", "1lmwEPCm3Gy0fhgD4zHLr748cz0SEIqC_", "1lnJU71OiGDbVhyv6nl-2jdS_egH5HWws", "1lsl-h6WnFD3Ce6w9f9b2mkXZ-MrlfUwF", "1lu-J9VE7HqwrDgofCq61rMnEuFCrfP_e", "1mH1D8lKbBKkN0abiVey01o3f5oOoXXSR", "1mJz02mmZOLtYSLvzVmzsFswX4OmWY9fk", "1mS6PltmSwoMb8KveGrWBsepod7mT2Uw7", "1mTbTpSLCMNOXiQdR-V9VsSZl15WAvI3q", "1mXLHJ8xIjKiXzl3MnXYtZHJ7en3_IiSg", "1mXoip1Lk4Ra9vGXFxJCXW50yFSIcEviJ", "1mf_sU5ilRPCCGgXNbnTlDWhRgM7Up1Dj", "1miHwZt7XBAL-eCaUvFdEMRXYslwU7XfS", "1mkGE8l85HbocGiU1PCZkcLB61jWPohPV", "1mxiL8B3MfCDVs_vJnQTi3z_13-I4m4q_", "1myhflnphVn7cHHbH9Z8mBHdhTzoLO9pl", "1n9CIO7PkUP-5xwooyycIops9P8348dTO", "1nEm1w1sng9ub5HA27aXoiCthh3ZszVHE", "1nHNsAeMHLUPNOBhVoWD3LwxCiHt0c4F8", "1nOfKyn4PiN2xpKUkftNYH6BnS8zVTEw8", "1nQMVSTz8W1tO1cY_AFlEHEiIgdcrxoac", "1nSu6-qu9Pl7n_YhOIswdlnTsFo8WHTC1", "1ncnGxjxeByQol1hGfQlLuxdCCGGIOdws", "1neEpG0_legDfB2eSK_X34FKhmb4nZDf_", "1njJL6KlE81oG0uLCJrudNJFlrXjv-3XL", "1norrbBiIYWimathc9yeqd8o9NVCIn2CS", "1nsy1wYi-XGeUFQXHtCDTwk5dIVLo2TGZ", "1nvAqkbUOTmsweH1FF7WeN0dk1BXoqbv2", "1ny7miTuix8AeUaajBFNjTiQ0xcUWEF8N", "1oBK3lYm2_0i8Un15D_bjzHeiZt7ylOpd", "1or_hvbwle07d6h1Gb7VNsotQAvJdIc93", "1osZ2Ao6HPrTlvQZzK5v6C4elfguANPEh", "1p9zj3pMZ-7siugmEdqBFcQ0qVTekwQ_E", "1pZ3MYb0TH1zot5jNtKpxY9sXOn-dP05Y", "1pj8k03u73PwmIgarq5X465WcXPtuxEu4", "1pkjNj-i-wvgTIEYHJ31oZZgdiKAdzCfl", "1pmNP0gmjr0nNW14HbXDxCz_Oc3KsWcsm", "1puzWfYr8Sj3O_jaJ7bmUOz8ngYcHojkJ", "1q-Uye6Is0LwbMXUS35XgjjHCp6cl1q1P", "1qBAI7SSxmMFRoVVQdUg_a8K-mCFgL2QN", "1qS-6B3CfoPvU3syu9DnkGPqaBt7YA5_N", "1qeNbf4R_fw5UJEAzWVx85q1rbCV35xfD", "1rLHm42AahT3oS0_77M81IMU3VoZeR1jp", "1rSWxOq3G-lAHnyM_wTB0eJ1-NO_3XRo4", "1rWIDz0sb00bOOhDWaMKN0CTND9e5j2xR", "1rhmDUSY9yuDVnABxLZEyfs7_tt7yFCKy", "1rlt6E_XWpAcha3BdAh8vkdcuD2fVkuOn", "1sFkYOubwkyb0B-UvZSZR39k_TNWwPFI2", "1sRovY-Zj9R6AJFfov-BlQEgViY7KWXQA", "1skuNJCM-i0-dHs1wSZh_08KvbTqPMsUe", "1soEbrH6RKurP-o-qqBeddQ2uDzzTM-xW", "1spohouart_D-78PI3rfc8VxmIgM_-Hm9", "1sqYlVXMWhkSM49PrzSu-2LnFBehfDjr_", "1t56uP2NZrG5xxefhDshIprr0GUTOAJ5U", "1tPjXQMObrZPeyEslWwux53OA_J_wL1Ms", "1tRuCVCjEGZJUvSaF-zcl7U1VrTPbUsLK", "1t_B38jkMCq3zhbU6HrwFFEJbNismX67d", "1tawGjV1MJVTKiksASOJBT2SFBD5-TAF9", "1trKgLEzUhd8NOxn6tIh6GS-gBBHCmSaR", "1twyqaTFTj3MS1QrJqgIWoh5ZRJk_HQ3w", "1tzNrliP6Fobh4mHMNHONfrCkRxB4L2T-", "1u1oj6Q_R9q8G5i1-bPIxcTrRQeAiQea2", "1u2TBrq8EIyz0B8Ey6zJcZbnaGcZBqZDv", "1u8vGaf4kgPeHCsVCuE6FbpLRolirqmBt", "1uO7fYhZuK3paGEUM7ndojeexhWI_Lek0", "1uQMkJgNXW53KIxuS3GpPS3QVe1hdqRE3", "1uUNV6PyRVrq7nuoVcO168x8300-30SPw", "1uYLqfgtRyPeGYYRzWXps614ly0JSssiH", "1uZKpGZh3H_HIGfFFdHxLfloVmZ9uNwee", "1uiWU-j--cy3n6SsS-eYCmjie1LVEzIFL", "1ulN4E193veSARk6pIjJHeqojvCxkvfP7", "1un0FcCTXLlCoaYDSpQT0UDTeF5CG4iWv", "1ut9VoSh99OU3pGaeCTKYWpW5s-PNI2pt", "1uuso9IHUdGVve58_m-egE0GbfhsZ0Q5_", "1vG0KW6LCe2c3kSG7UwgHMXT_1eyufW8n", "1vMRQaTPImJu9_Orfvp8yDDe-rpGWr192", "1vY_dllpaNMa9bMTCDdvb-fHv21Hv7Z94", "1vcVBHKpvuTpoXjPfRoV4E_dqrGFLB9wu", "1vztq1oB5IXFA8DAdIEib6A31wXcDdrK4", "1w46Ff4zQ0cdnxJ-GGX_TI1qFfZwH9ui0", "1wD7DkHOiDpszEY0QUG7dJDIXYwr9Rnmb", "1wDfT5x4x2rrGvtfwH_CAaLVN0KdBSgDc", "1wUCN16jF05Pmxcxx4WiYd24dXOoOqRZ4", "1wzyj8ooa4y6olp9Tw-Cfy71fMqkkLn0n", "1xE1ggJ_VQYn6PLkXgRuen4tEHVT3-BP_", "1xFOEH8CWZqnprGrDqXkHCsBuyi-fc68Q", "1xQeyAqXItide8AAslmW73D0xJhZeisC_", "1xj2JmrKLqI3LatWfBiIfrT5ExEj_ZrJB", "1xtKFBH6ZXY_g18bqgc0Tn8Ytt5SykVxg", "1y7spPA-RwEKvlSgl2CLW1vuSQuXG5nMG", "1yH0gd8i3SRI1hN9kna8HMpXen0VB_aJC", "1yK433c6LXS0FbqxoG7phu-uorduTqwvQ", "1yVpasj9y3YmYBNRd7tqnuKfSHXTJbfV5", "1y_abwsPmgqdCP-eg5lFlBg4-Ijao0GWh", "1ydHqyR6iCT5w-_U5PcyFaPhGOgotCMLq", "1yeHvvGlY3kXTTG6HDFZtYhdn11x0HR0B", "1yk_eza6ruOq6M1eCQv31TZUagJ1eL-tn", "1yt9lAyigqdrWYbRQglOCRz_zMlsF0XbE", "1yu511RSbO-ffNhG_JPpHo4Aal3c3dYdu", "1z4ZYtsf8VyEFMsYqv3B34CgKab_arOoi", "1z4sQXXJSemgD545Wptm0pIcia-TH3R2s", "1z5PPD2Nj9IRPPT7zTxtcic64yleYFg-X", "1zGVJEKU8JVQwAZB_HDLsyJQiQRK6ELnU", "1zIOl9J1-0ohN4fRnISCbxRY-nX80rGpQ", "1zIZzU2YXVtzFnjo21h4n0SlvfjYkxQB5", "1zSZz3TA7vnjbsPeB831kg9R3E3F4Uh-g", "1zXRb_ytdlPyyPog60Ujo5NPUIlVhgbVr", "1zgvH2k1M1Pfi6zl1cuxa8rq9KKJUhqRs"]);
const _origGetDriveThumbUrl = typeof getDriveThumbUrl === 'function' ? getDriveThumbUrl : (id, w=1200) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
getDriveThumbUrl = window.getDriveThumbUrl = function(driveId, width = 1400) {
  if (driveId && JOURNAL_CDN_IDS.has(driveId)) return `https://journal.placeandera.com/media/${driveId}.jpg`;
  return _origGetDriveThumbUrl(driveId, width);
};
const BANQUE_SUJETS = [
  {
    "shots": [
      {
        "driveId": "media/sujets/S-03/S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
        "r2Url": "media/sujets/S-03/S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
        "code": "01 · Architecte Trdat",
        "fileName": "S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'architecte Trdat et les tailleurs arméniens élevant les piliers fasciculés et arcs brisés de la cathédrale d'Ani (1001)",
        "labelEn": "L'architecte Trdat et les tailleurs arméniens élevant les piliers fasciculés et arcs brisés de la cathédrale d'Ani (1001)"
      },
      {
        "driveId": "media/sujets/S-03/S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
        "r2Url": "media/sujets/S-03/S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
        "code": "02 · Ruines d'Ani",
        "fileName": "S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les Ruines d'Ani : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-03/S03-03-ruines-ani-implantation-geographique-rel.jpg",
        "r2Url": "media/sujets/S-03/S03-03-ruines-ani-implantation-geographique-rel.jpg",
        "code": "03 · ★ Ruines d'Ani",
        "fileName": "S03-03-ruines-ani-implantation-geographique-rel.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Les Ruines d'Ani : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-03/S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
        "r2Url": "media/sujets/S-03/S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
        "code": "04 · Ruines d'Ani",
        "fileName": "S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-03/S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
        "r2Url": "media/sujets/S-03/S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
        "code": "05 · Marchands de soie",
        "fileName": "S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marchands de soie persans et arméniens sous la voûte d'un caravansérail d'Ani face aux porteurs et muletiers",
        "labelEn": "Marchands de soie persans et arméniens sous la voûte d'un caravansérail d'Ani face aux porteurs et muletiers"
      },
      {
        "driveId": "media/sujets/S-03/S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
        "r2Url": "media/sujets/S-03/S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
        "code": "06 · Grand-mère teignant",
        "fileName": "S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille de tisserands d'Ani : grand-mère teignant la laine à la garance rouge, mère au métier vertical et enfants",
        "labelEn": "Famille de tisserands d'Ani : grand-mère teignant la laine à la garance rouge, mère au métier vertical et enfants"
      },
      {
        "driveId": "media/sujets/S-03/S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "r2Url": "media/sujets/S-03/S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "code": "07 · Ruines d'Ani",
        "fileName": "S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-03/S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
        "r2Url": "media/sujets/S-03/S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
        "code": "08 · Pressoir à huile",
        "fileName": "S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Galeries souterraines creusées dans le tuf sous Ani : pressoir à huile de lin, jarres à grain et citernes fraîches",
        "labelEn": "Galeries souterraines creusées dans le tuf sous Ani : pressoir à huile de lin, jarres à grain et citernes fraîches"
      },
      {
        "driveId": "media/sujets/S-03/S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "r2Url": "media/sujets/S-03/S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "code": "09 · Ruines d'Ani",
        "fileName": "S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-03/S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
        "r2Url": "media/sujets/S-03/S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
        "code": "10 · Ruines d'Ani",
        "fileName": "S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-03",
    "title": "Ani",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment une métropole médiévale de cent mille habitants sur la Route de la Soie est-elle devenue une cité silencieuse au bord d'un gouffre ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "frontière Turquie/Arménie",
    "approach": "Au tournant de l'an mil, sur un plateau volcanique défendu par les gorges de l'Akhourian, les rois bagratides d'Arménie font d'Ani un carrefour caravanier rivalisant avec Constantinople et Bagdad.",
    "site": "Ani, près de Kars, Türkiye",
    "mapPlan": "Anatolie orientale → Kars → plateau d’Ani et vallée de l’Akhourian.",
    "howTo": "Les maîtres tailleurs assemblent le tuf volcanique ocre, rouge et noir en doubles remparts et en voûtes à arcs brisés conçues par l'architecte Trdat pour résister aux secousses.",
    "lat": 40.5075,
    "lon": 43.5728,
    "linkedPlaceId": "ani",
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-05/S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
        "r2Url": "media/sujets/S-05/S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
        "code": "01 · À l'aube",
        "fileName": "S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "À l'aube de l'équinoxe : les astronomes de Cahokia alignant le soleil levant depuis le cercle de cèdres de Woodhenge",
        "labelEn": "À l'aube de l'équinoxe : les astronomes de Cahokia alignant le soleil levant depuis le cercle de cèdres de Woodhenge"
      },
      {
        "driveId": "media/sujets/S-05/S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
        "r2Url": "media/sujets/S-05/S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
        "code": "02 · Tertres de Cahokia",
        "fileName": "S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-05/S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
        "r2Url": "media/sujets/S-05/S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
        "code": "03 · Bâtisseurs de Caho.",
        "fileName": "S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bâtisseurs de Cahokia tassant en paniers d'osier les couches alternées de sable drainant et d'argile sur Monks Mound (v. 1120)",
        "labelEn": "Bâtisseurs de Cahokia tassant en paniers d'osier les couches alternées de sable drainant et d'argile sur Monks Mound (v. 1120)"
      },
      {
        "driveId": "media/sujets/S-05/S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
        "r2Url": "media/sujets/S-05/S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
        "code": "04 · Tertres de Cahokia",
        "fileName": "S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Les Tertres de Cahokia : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-05/S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
        "r2Url": "media/sujets/S-05/S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
        "code": "05 · Tertres de Cahokia",
        "fileName": "S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Les Tertres de Cahokia : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-05/S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
        "r2Url": "media/sujets/S-05/S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
        "code": "06 · Tertres de Cahokia",
        "fileName": "S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-05/S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
        "r2Url": "media/sujets/S-05/S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
        "code": "07 · ★ Dignitaires",
        "fileName": "S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rassemblement sur la Grand Plaza nivelée de Cahokia : dignitaires sur la terrasse haute et joueurs de disque en pierre chunkey",
        "labelEn": "Rassemblement sur la Grand Plaza nivelée de Cahokia : dignitaires sur la terrasse haute et joueurs de disque en pierre chunkey"
      },
      {
        "driveId": "media/sujets/S-05/S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
        "r2Url": "media/sujets/S-05/S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
        "code": "08 · Foyer domestique",
        "fileName": "S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foyer domestique à Cahokia : mouture du maïs nixtamalisé, courges rôties, graines de tournesol et poisson-chat fumé",
        "labelEn": "Foyer domestique à Cahokia : mouture du maïs nixtamalisé, courges rôties, graines de tournesol et poisson-chat fumé"
      },
      {
        "driveId": "media/sujets/S-05/S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
        "r2Url": "media/sujets/S-05/S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
        "code": "09 · Tertres de Cahokia",
        "fileName": "S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les Tertres de Cahokia : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-05/S05-10-tertres-cahokia-reconstitution-documenta.jpg",
        "r2Url": "media/sujets/S-05/S05-10-tertres-cahokia-reconstitution-documenta.jpg",
        "code": "10 · Tertres de Cahokia",
        "fileName": "S05-10-tertres-cahokia-reconstitution-documenta.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Tertres de Cahokia : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Tertres de Cahokia : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-05",
    "title": "Cahokia",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment une cité nord-américaine sans roue ni bêtes de trait a-t-elle érigé une pyramide de terre plus vaste à sa base que celle de Khéops ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "États-Unis",
    "approach": "Au douzième siècle, face à la confluence du Mississippi et du Missouri, Cahokia rassemble jusqu'à vingt mille habitants autour d'immenses esplanades et de cent vingt tertres monumentaux.",
    "site": "Cahokia Mounds, près de Collinsville, Illinois, États-Unis",
    "mapPlan": "Bassin du Mississippi → région de Saint-Louis → Monks Mound et Grand Plaza.",
    "howTo": "Panier après panier, les bâtisseurs portent sur le dos six cent mille mètres cubes de terre en alternant argile imperméable et sable drainant pour empêcher le grand tertre de s'affaisser sous les pluies.",
    "lat": 38.6551,
    "lon": -90.0621,
    "linkedPlaceId": "cahokia",
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-04/S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
        "r2Url": "media/sujets/S-04/S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
        "code": "01 · Nan Madol",
        "fileName": "S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Nan Madol sur le récif à l'époque des Saudeleur (v. 1200–1500)",
        "labelEn": "Nan Madol sur le récif à l'époque des Saudeleur (v. 1200–1500)"
      },
      {
        "driveId": "media/sujets/S-04/S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
        "r2Url": "media/sujets/S-04/S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
        "code": "02 · Plateforme récifale",
        "fileName": "S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Plateforme récifale et canaux de marée à Pohnpei",
        "labelEn": "Plateforme récifale et canaux de marée à Pohnpei"
      },
      {
        "driveId": "media/sujets/S-04/S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
        "r2Url": "media/sujets/S-04/S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
        "code": "03 · Coupe d'un îlot",
        "fileName": "S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Coupe d'un îlot artificiel en basalte et corail",
        "labelEn": "Coupe d'un îlot artificiel en basalte et corail"
      },
      {
        "driveId": "media/sujets/S-04/S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
        "r2Url": "media/sujets/S-04/S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
        "code": "04 · Savoir-faire techn.",
        "fileName": "S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nan Madol : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Nan Madol : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-04/S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
        "r2Url": "media/sujets/S-04/S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
        "code": "05 · Transport lagunair.",
        "fileName": "S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport lagunaire d'un prisme de basalte sur radeau à marée haute à Pohnpei",
        "labelEn": "Transport lagunaire d'un prisme de basalte sur radeau à marée haute à Pohnpei"
      },
      {
        "driveId": "media/sujets/S-04/S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
        "r2Url": "media/sujets/S-04/S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
        "code": "06 · ★ Îlots de basalte,",
        "fileName": "S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue aérienne de la cité lacustre vivante de Nan Madol : îlots de basalte, maisons à toits de pandanus et canaux (XIIIe s.)",
        "labelEn": "Vue aérienne de la cité lacustre vivante de Nan Madol : îlots de basalte, maisons à toits de pandanus et canaux (XIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-04/S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
        "r2Url": "media/sujets/S-04/S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
        "code": "07 · Vue aérienne",
        "fileName": "S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue aérienne des îlots artificiels en basalte et des canaux de marée à Nan Madol (XIIIe s.)",
        "labelEn": "Vue aérienne des îlots artificiels en basalte et des canaux de marée à Nan Madol (XIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-04/S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
        "r2Url": "media/sujets/S-04/S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
        "code": "08 · Canal lagunaire",
        "fileName": "S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Canal lagunaire et murailles de prismes de basalte à Nan Madol (XIIIe–XVe s.)",
        "labelEn": "Canal lagunaire et murailles de prismes de basalte à Nan Madol (XIIIe–XVe s.)"
      },
      {
        "driveId": "media/sujets/S-04/S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
        "r2Url": "media/sujets/S-04/S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
        "code": "09 · Aîné tressant",
        "fileName": "S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie familiale à Nan Madol sous les Saudeleur : aîné tressant le sennit, mère, bébé et enfants",
        "labelEn": "Vie familiale à Nan Madol sous les Saudeleur : aîné tressant le sennit, mère, bébé et enfants"
      },
      {
        "driveId": "media/sujets/S-04/S04-10-nan-madol-implantation-geographique-reli.jpg",
        "r2Url": "media/sujets/S-04/S04-10-nan-madol-implantation-geographique-reli.jpg",
        "code": "10 · Implantation géogr.",
        "fileName": "S04-10-nan-madol-implantation-geographique-reli.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nan Madol : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Nan Madol : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-04/S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
        "r2Url": "media/sujets/S-04/S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
        "code": "11 · Dignitaires Saudel.",
        "fileName": "S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dignitaires Saudeleur dans l'enceinte de Nan Douwas et porteurs d'offrandes sur le canal",
        "labelEn": "Dignitaires Saudeleur dans l'enceinte de Nan Douwas et porteurs d'offrandes sur le canal"
      },
      {
        "driveId": "media/sujets/S-04/S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
        "r2Url": "media/sujets/S-04/S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
        "code": "12 · Reconstitution doc.",
        "fileName": "S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nan Madol : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Nan Madol : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-04/S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
        "r2Url": "media/sujets/S-04/S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
        "code": "13 · Cour cérémonielle.",
        "fileName": "S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cour cérémonielle Saudeleur sous abri en feuilles de pandanus et préparation du sakau",
        "labelEn": "Cour cérémonielle Saudeleur sous abri en feuilles de pandanus et préparation du sakau"
      },
      {
        "driveId": "media/sujets/S-04/S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
        "r2Url": "media/sujets/S-04/S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
        "code": "14 · Pose en assises",
        "fileName": "S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pose en assises croisées des colonnes de basalte et remplissage de corail concassé",
        "labelEn": "Pose en assises croisées des colonnes de basalte et remplissage de corail concassé"
      },
      {
        "driveId": "media/sujets/S-04/S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
        "r2Url": "media/sujets/S-04/S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
        "code": "15 · Enceinte royale",
        "fileName": "S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Enceinte royale de Nan Douwas en orgues basaltiques empilées à sec (XIVe s.)",
        "labelEn": "Enceinte royale de Nan Douwas en orgues basaltiques empilées à sec (XIVe s.)"
      },
      {
        "driveId": "media/sujets/S-04/S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
        "r2Url": "media/sujets/S-04/S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
        "code": "16 · Relevé archéologiq.",
        "fileName": "S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Archive >100 ans",
        "labelFr": "Relevé archéologique de Paul Hambruch et de ses guides pohnpéiens à Nan Madol (1910)",
        "labelEn": "Relevé archéologique de Paul Hambruch et de ses guides pohnpéiens à Nan Madol (1910)"
      },
      {
        "driveId": "media/sujets/S-04/S04-17-releve-archeologique-historique-paul-ham.jpg",
        "r2Url": "media/sujets/S-04/S04-17-releve-archeologique-historique-paul-ham.jpg",
        "code": "17 · Relevé archéologiq.",
        "fileName": "S04-17-releve-archeologique-historique-paul-ham.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Archive >100 ans",
        "labelFr": "Relevé archéologique historique de Paul Hambruch (1910)",
        "labelEn": "Relevé archéologique historique de Paul Hambruch (1910)"
      }
    ],
    "code": "S-04",
    "title": "Nan Madol",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment une société insulaire du Pacifique a-t-elle bâti quatre-vingt-douze îlots artificiels avec d'immenses colonnes de basalte, sans métal ni poulie ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Micronésie",
    "approach": "Au large de Pohnpei, entre le douzième et le quinzième siècle, la dynastie Saudeleur érige Nan Madol directement sur un récif corallien parcouru par les marées.",
    "site": "Nan Madol, au large de Temwen, Pohnpei, Micronésie",
    "mapPlan": "Pacifique → Pohnpei → Temwen → îlots et canaux du site.",
    "howTo": "Les bâtisseurs empilent sans mortier de longs prismes naturels de basalte volcanique, croisés comme des rondins, puis comblent le cœur de chaque îlot avec des blocs de corail.",
    "lat": 6.8419,
    "lon": 158.3322,
    "linkedPlaceId": "nan-madol",
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-14/S14-01-skara-brae-lac-v-31002500-av.jpg",
        "r2Url": "media/sujets/S-14/S14-01-skara-brae-lac-v-31002500-av.jpg",
        "code": "01 · Skara Brae",
        "fileName": "S14-01-skara-brae-lac-v-31002500-av.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Skara Brae près du lac (v. 3100–2500 av. n. è.)",
        "labelEn": "Skara Brae près du lac (v. 3100–2500 av. n. è.)"
      },
      {
        "driveId": "media/sujets/S-14/S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
        "r2Url": "media/sujets/S-14/S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
        "code": "02 · Carte ancienne",
        "fileName": "S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Archive >100 ans",
        "labelFr": "Carte ancienne des Orcades (Joan Blaeu, 1654)",
        "labelEn": "Carte ancienne des Orcades (Joan Blaeu, 1654)"
      },
      {
        "driveId": "media/sujets/S-14/S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
        "r2Url": "media/sujets/S-14/S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
        "code": "03 · Traîneau de bois",
        "fileName": "S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traîneau de bois flotté et portage de lauzes plates sur la dune côtière de la baie de Skaill",
        "labelEn": "Traîneau de bois flotté et portage de lauzes plates sur la dune côtière de la baie de Skaill"
      },
      {
        "driveId": "media/sujets/S-14/S14-04-littoral-baie-skaill-orcades.jpg",
        "r2Url": "media/sujets/S-14/S14-04-littoral-baie-skaill-orcades.jpg",
        "code": "04 · Littoral",
        "fileName": "S14-04-littoral-baie-skaill-orcades.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le littoral de la baie de Skaill aux Orcades",
        "labelEn": "Le littoral de la baie de Skaill aux Orcades"
      },
      {
        "driveId": "media/sujets/S-14/S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
        "r2Url": "media/sujets/S-14/S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
        "code": "05 · Une pièce, trois",
        "fileName": "S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Une pièce, trois usages : mobilier de pierre néolithique",
        "labelEn": "Une pièce, trois usages : mobilier de pierre néolithique"
      },
      {
        "driveId": "media/sujets/S-14/S14-06-skara-brae-savoir-faire-technique-outill.jpg",
        "r2Url": "media/sujets/S-14/S14-06-skara-brae-savoir-faire-technique-outill.jpg",
        "code": "06 · Savoir-faire techn.",
        "fileName": "S14-06-skara-brae-savoir-faire-technique-outill.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Skara Brae : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Skara Brae : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-14/S14-07-outillage-neolithique-orcades-pics-bois.jpg",
        "r2Url": "media/sujets/S-14/S14-07-outillage-neolithique-orcades-pics-bois.jpg",
        "code": "07 · Pics en bois",
        "fileName": "S14-07-outillage-neolithique-orcades-pics-bois.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage néolithique des Orcades : pics en bois de cerf, grattoirs de silex, os de baleine et poterie",
        "labelEn": "Outillage néolithique des Orcades : pics en bois de cerf, grattoirs de silex, os de baleine et poterie"
      },
      {
        "driveId": "media/sujets/S-14/S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
        "r2Url": "media/sujets/S-14/S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
        "code": "08 · ★ Aîné, mère encei.",
        "fileName": "S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)",
        "labelEn": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)"
      },
      {
        "driveId": "media/sujets/S-14/S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "r2Url": "media/sujets/S-14/S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "code": "09 · Vie matérielle, ge.",
        "fileName": "S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-14/S14-10-skara-brae-reconstitution-documentaire-f.jpg",
        "r2Url": "media/sujets/S-14/S14-10-skara-brae-reconstitution-documentaire-f.jpg",
        "code": "10 · Reconstitution doc.",
        "fileName": "S14-10-skara-brae-reconstitution-documentaire-f.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Skara Brae : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Skara Brae : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-14/S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "r2Url": "media/sujets/S-14/S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "code": "11 · Le passage couvert",
        "fileName": "S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique",
        "labelEn": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique"
      },
      {
        "driveId": "media/sujets/S-14/S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
        "r2Url": "media/sujets/S-14/S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
        "code": "12 · Foyer central",
        "fileName": "S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foyer central de tourbe, dressoir et lits-coffres en dalles de pierre à Skara Brae (v. 2900 av. n. è.)",
        "labelEn": "Foyer central de tourbe, dressoir et lits-coffres en dalles de pierre à Skara Brae (v. 2900 av. n. è.)"
      },
      {
        "driveId": "media/sujets/S-14/S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
        "r2Url": "media/sujets/S-14/S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
        "code": "13 · Collecte des patel.",
        "fileName": "S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Collecte des patelles, poissons et bois flotté à marée basse par les anciens et enfants de Skara Brae",
        "labelEn": "Collecte des patelles, poissons et bois flotté à marée basse par les anciens et enfants de Skara Brae"
      },
      {
        "driveId": "media/sujets/S-14/S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "r2Url": "media/sujets/S-14/S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "code": "14 · Vie matérielle, ge.",
        "fileName": "S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-14/S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
        "r2Url": "media/sujets/S-14/S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
        "code": "15 · Aîné, mère enceint.",
        "fileName": "S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)",
        "labelEn": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)"
      },
      {
        "driveId": "media/sujets/S-14/S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "r2Url": "media/sujets/S-14/S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "code": "16 · Le passage couvert",
        "fileName": "S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique",
        "labelEn": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique"
      },
      {
        "driveId": "media/sujets/S-14/S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
        "r2Url": "media/sujets/S-14/S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
        "code": "17 · William Watt",
        "fileName": "S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au lendemain de la grande tempête de l'hiver 1850 : William Watt et les habitants devant la dune ouverte",
        "labelEn": "Au lendemain de la grande tempête de l'hiver 1850 : William Watt et les habitants devant la dune ouverte"
      }
    ],
    "code": "S-14",
    "title": "Skara Brae",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "À quoi ressemblait le quotidien d'un foyer européen il y a cinq mille ans, sur une île battue par les vents où le bois manquait presque totalement ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Écosse",
    "approach": "Aux Orcades, vers trois mille avant notre ère, les familles néolithiques de Skara Brae encastrent leurs maisons de dalles sèches sous un tertre isolant de tourbe et de cendres.",
    "site": "Skara Brae, baie de Skaill, Orcades, Écosse",
    "mapPlan": "Écosse → Orcades → baie de Skaill → plan du village.",
    "howTo": "Faute d'arbres, toute la pièce est façonnée en grès plat : deux lits-coffres garnis de bruyère et de peaux de mouton, un dressoir à étagères et un foyer central où brûle la tourbe.",
    "lat": 59.0487,
    "lon": -3.3418,
    "linkedPlaceId": "skara-brae",
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-75/S75-01-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "r2Url": "media/sujets/S-75/S75-01-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S75-01-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Angkor et l'empire hydraulique khmer : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Angkor et l'empire hydraulique khmer : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-75/S75-02-maitres-sculpteurs-khmers-ciselant-bas-r.jpg",
        "r2Url": "media/sujets/S-75/S75-02-maitres-sculpteurs-khmers-ciselant-bas-r.jpg",
        "code": "02 · Maitres sculpteurs.",
        "fileName": "S75-02-maitres-sculpteurs-khmers-ciselant-bas-r.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitres sculpteurs khmers ciselant les bas-reliefs en gres fin sur echafaudage de bambou ligature au rotin",
        "labelEn": "Maitres sculpteurs khmers ciselant les bas-reliefs en gres fin sur echafaudage de bambou ligature au rotin"
      },
      {
        "driveId": "media/sujets/S-75/S75-03-angkor-empire-hydraulique-khmer-transpor.jpg",
        "r2Url": "media/sujets/S-75/S75-03-angkor-empire-hydraulique-khmer-transpor.jpg",
        "code": "03 · Transport des maté.",
        "fileName": "S75-03-angkor-empire-hydraulique-khmer-transpor.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Angkor et l'empire hydraulique khmer : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Angkor et l'empire hydraulique khmer : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-75/S75-04-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "r2Url": "media/sujets/S-75/S75-04-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "code": "04 · Savoir-faire techn.",
        "fileName": "S75-04-angkor-empire-hydraulique-khmer-savoir-f.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Angkor et l'empire hydraulique khmer : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Angkor et l'empire hydraulique khmer : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-75/S75-05-cortege-dignitaire-khmer-parasol-soie-cr.jpg",
        "r2Url": "media/sujets/S-75/S75-05-cortege-dignitaire-khmer-parasol-soie-cr.jpg",
        "code": "05 · ★ Cortege d'un dig.",
        "fileName": "S75-05-cortege-dignitaire-khmer-parasol-soie-cr.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cortege d'un dignitaire khmer sous parasol de soie croisant les porteurs de paniers sur une chaussee a balustrade Naga",
        "labelEn": "Cortege d'un dignitaire khmer sous parasol de soie croisant les porteurs de paniers sur une chaussee a balustrade Naga"
      },
      {
        "driveId": "media/sujets/S-75/S75-06-ingenieurs-ouvriers-khmers-reglant-dever.jpg",
        "r2Url": "media/sujets/S-75/S75-06-ingenieurs-ouvriers-khmers-reglant-dever.jpg",
        "code": "06 · Ingenieurs et ouvr.",
        "fileName": "S75-06-ingenieurs-ouvriers-khmers-reglant-dever.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingenieurs et ouvriers khmers reglant un deversoir en laterite du grand Baray occidental d'Angkor (XIIe s.)",
        "labelEn": "Ingenieurs et ouvriers khmers reglant un deversoir en laterite du grand Baray occidental d'Angkor (XIIe s.)"
      },
      {
        "driveId": "media/sujets/S-75/S75-07-angkor-empire-hydraulique-khmer-implanta.jpg",
        "r2Url": "media/sujets/S-75/S75-07-angkor-empire-hydraulique-khmer-implanta.jpg",
        "code": "07 · Implantation géogr.",
        "fileName": "S75-07-angkor-empire-hydraulique-khmer-implanta.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Angkor et l'empire hydraulique khmer : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Angkor et l'empire hydraulique khmer : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-75/S75-08-flottage-bloc-gres-carrieres-monts-kulen.jpg",
        "r2Url": "media/sujets/S-75/S75-08-flottage-bloc-gres-carrieres-monts-kulen.jpg",
        "code": "08 · Flottage d'un bloc",
        "fileName": "S75-08-flottage-bloc-gres-carrieres-monts-kulen.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flottage d'un bloc de gres des carrieres des monts Kulen sur un radeau de bambou le long d'un canal d'Angkor",
        "labelEn": "Flottage d'un bloc de gres des carrieres des monts Kulen sur un radeau de bambou le long d'un canal d'Angkor"
      },
      {
        "driveId": "media/sujets/S-75/S75-09-repas-familial-khmer-maison-pilotis-angk.jpg",
        "r2Url": "media/sujets/S-75/S75-09-repas-familial-khmer-maison-pilotis-angk.jpg",
        "code": "09 · Riz gluant",
        "fileName": "S75-09-repas-familial-khmer-maison-pilotis-angk.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas familial khmer sous une maison sur pilotis a Angkor : riz gluant en bambou, poisson grille du Tonle Sap et sucre de palme",
        "labelEn": "Repas familial khmer sous une maison sur pilotis a Angkor : riz gluant en bambou, poisson grille du Tonle Sap et sucre de palme"
      },
      {
        "driveId": "media/sujets/S-75/S75-10-famille-khmere-repiquant-riz-parcelle-ir.jpg",
        "r2Url": "media/sujets/S-75/S75-10-famille-khmere-repiquant-riz-parcelle-ir.jpg",
        "code": "10 · Aine, mere, bebe",
        "fileName": "S75-10-famille-khmere-repiquant-riz-parcelle-ir.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille khmere repiquant le riz dans une parcelle irriguee par les canaux d'Angkor : aine, mere, bebe et enfants",
        "labelEn": "Famille khmere repiquant le riz dans une parcelle irriguee par les canaux d'Angkor : aine, mere, bebe et enfants"
      }
    ],
    "code": "S-75",
    "title": "Angkor",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment la cité khmère d'Angkor a-t-elle dompté six mois de mousson torrentielle et six mois de sécheresse pour nourrir près d'un million d'habitants ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Cambodge, époque angkorienne et transformations ultérieures",
    "approach": "Entre le neuvième et le treizième siècle au nord du lac Tonlé Sap, les ingénieurs khmers transforment toute la plaine forestière en une immense machine hydraulique de canaux et de digues.",
    "site": "Angkor, province de Siem Reap, Cambodge",
    "mapPlan": "Asie du Sud-Est → Cambodge → lac Tonlé Sap → réseau des barays d'Angkor",
    "howTo": "D'immenses réservoirs rectangulaires en terre endiguée, les barays longs de huit kilomètres, captent les rivières descendues des monts Kulen et redistribuent l'eau par gravité vers les rizières en saison sèche.",
    "lat": 13.412,
    "lon": 103.867,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-77/S77-01-charrettes-bois-zebus-barques-fond-plat.jpg",
        "r2Url": "media/sujets/S-77/S77-01-charrettes-bois-zebus-barques-fond-plat.jpg",
        "code": "01 · Charrettes en bois",
        "fileName": "S77-01-charrettes-bois-zebus-barques-fond-plat.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charrettes en bois a zebus et barques a fond plat chargeant coton et poteries sur un quai de l'Indus",
        "labelEn": "Charrettes en bois a zebus et barques a fond plat chargeant coton et poteries sur un quai de l'Indus"
      },
      {
        "driveId": "media/sujets/S-77/S77-02-grand-bain-citadelle-mohenjo-daro-bassin.jpg",
        "r2Url": "media/sujets/S-77/S77-02-grand-bain-citadelle-mohenjo-daro-bassin.jpg",
        "code": "02 · ★ Bassin de briques",
        "fileName": "S77-02-grand-bain-citadelle-mohenjo-daro-bassin.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le Grand Bain de la citadelle de Mohenjo-daro : bassin de briques scellees au bitume naturel et galeries a piliers",
        "labelEn": "Le Grand Bain de la citadelle de Mohenjo-daro : bassin de briques scellees au bitume naturel et galeries a piliers"
      },
      {
        "driveId": "media/sujets/S-77/S77-03-maison-mohenjo-daro-v-2400-av.jpg",
        "r2Url": "media/sujets/S-77/S77-03-maison-mohenjo-daro-v-2400-av.jpg",
        "code": "03 · Maison de Mohenjo.",
        "fileName": "S77-03-maison-mohenjo-daro-v-2400-av.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maison de Mohenjo-daro (v. 2400 av. J.-C.) : puits prive en briques coniques, sol de bain etanche et conduite vers l'egout couvert",
        "labelEn": "Maison de Mohenjo-daro (v. 2400 av. J.-C.) : puits prive en briques coniques, sol de bain etanche et conduite vers l'egout couvert"
      },
      {
        "driveId": "media/sujets/S-77/S77-04-entretien-municipal-rue-rectiligne-mohen.jpg",
        "r2Url": "media/sujets/S-77/S77-04-entretien-municipal-rue-rectiligne-mohen.jpg",
        "code": "04 · Soulevement des da.",
        "fileName": "S77-04-entretien-municipal-rue-rectiligne-mohen.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Entretien municipal dans une rue rectiligne de Mohenjo-daro : soulevement des dalles de brique du collecteur d'egout",
        "labelEn": "Entretien municipal dans une rue rectiligne de Mohenjo-daro : soulevement des dalles de brique du collecteur d'egout"
      },
      {
        "driveId": "media/sujets/S-77/S77-05-briquetiers-indus-moulant-briques-standa.jpg",
        "r2Url": "media/sujets/S-77/S77-05-briquetiers-indus-moulant-briques-standa.jpg",
        "code": "05 · 2:4 devant",
        "fileName": "S77-05-briquetiers-indus-moulant-briques-standa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Briquetiers de l'Indus moulant les briques standardisees au ratio exact 1:2:4 devant les fours de cuisson",
        "labelEn": "Briquetiers de l'Indus moulant les briques standardisees au ratio exact 1:2:4 devant les fours de cuisson"
      },
      {
        "driveId": "media/sujets/S-77/S77-06-cuisine-familiale-harappeenne-galettes-o.jpg",
        "r2Url": "media/sujets/S-77/S77-06-cuisine-familiale-harappeenne-galettes-o.jpg",
        "code": "06 · Galettes d'orge",
        "fileName": "S77-06-cuisine-familiale-harappeenne-galettes-o.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine familiale harappeenne : galettes d'orge et de ble sur plaque de terre cuite, lentilles, sesame et dattes",
        "labelEn": "Cuisine familiale harappeenne : galettes d'orge et de ble sur plaque de terre cuite, lentilles, sesame et dattes"
      },
      {
        "driveId": "media/sujets/S-77/S77-07-lapidaires-marchands-indus-percage-longu.jpg",
        "r2Url": "media/sujets/S-77/S77-07-lapidaires-marchands-indus-percage-longu.jpg",
        "code": "07 · Percage des longues",
        "fileName": "S77-07-lapidaires-marchands-indus-percage-longu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lapidaires et marchands de l'Indus : percage des longues perles de cornaline rouge et pesee aux cubes de silex calibres",
        "labelEn": "Lapidaires et marchands de l'Indus : percage des longues perles de cornaline rouge et pesee aux cubes de silex calibres"
      },
      {
        "driveId": "media/sujets/S-77/S77-08-famille-harappeenne-fraicheur-cour-briqu.jpg",
        "r2Url": "media/sujets/S-77/S77-08-famille-harappeenne-fraicheur-cour-briqu.jpg",
        "code": "08 · Grand-pere, mere e.",
        "fileName": "S77-08-famille-harappeenne-fraicheur-cour-briqu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille harappeenne dans la fraicheur d'une cour en brique : grand-pere, mere enceinte, bebe et jouets a roulettes en terre cuite",
        "labelEn": "Famille harappeenne dans la fraicheur d'une cour en brique : grand-pere, mere enceinte, bebe et jouets a roulettes en terre cuite"
      },
      {
        "driveId": "media/sujets/S-77/S77-09-fondeurs-cuivre-bronze-indus-coulant-lam.jpg",
        "r2Url": "media/sujets/S-77/S77-09-fondeurs-cuivre-bronze-indus-coulant-lam.jpg",
        "code": "09 · Fondeurs de cuivre",
        "fileName": "S77-09-fondeurs-cuivre-bronze-indus-coulant-lam.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fondeurs de cuivre et de bronze de l'Indus coulant lames plates, miroirs polis et statuettes a la cire perdue",
        "labelEn": "Fondeurs de cuivre et de bronze de l'Indus coulant lames plates, miroirs polis et statuettes a la cire perdue"
      },
      {
        "driveId": "media/sujets/S-77/S77-10-hauteur-yeux-toits-terrasses-terre-briqu.jpg",
        "r2Url": "media/sujets/S-77/S77-10-hauteur-yeux-toits-terrasses-terre-briqu.jpg",
        "code": "10 · Les toits-terrasses",
        "fileName": "S77-10-hauteur-yeux-toits-terrasses-terre-briqu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "A hauteur d'yeux sur les toits-terrasses en terre et brique de Mohenjo-daro au coucher du soleil",
        "labelEn": "A hauteur d'yeux sur les toits-terrasses en terre et brique de Mohenjo-daro au coucher du soleil"
      }
    ],
    "code": "S-77",
    "title": "Civilisation de l’Indus",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment les habitants de Mohenjo-daro disposaient-ils d'eau courante, de salles d'eau pavées et d'égouts couverts dans chaque rue il y a plus de quatre mille ans ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pakistan et nord-ouest de l’Inde, IIIe–IIe millénaires av. n. è.",
    "approach": "Vers deux mille cinq cents avant notre ère, dans la vallée de l'Indus, les cités harappéennes s'organisent sur un plan quadrillé bâti en briques cuites de proportions strictement standardisées.",
    "site": "Mohenjo-daro et Harappa, bassin de l'Indus, Pakistan",
    "mapPlan": "Asie du Sud → bassin de l'Indus et de la Ghaggar-Hakra → citadelle et ville basse de Mohenjo-daro",
    "howTo": "Près de sept cents puits cylindriques en briques trapézoïdales alimentent les maisons : les eaux usées s'écoulent depuis des plates-formes étanches au bitume vers des rigoles en terre cuite reliées aux collecteurs couverts des rues.",
    "lat": 27.324,
    "lon": 68.138,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-73/S73-01-tournant-metallurgique-v-1150-av-j.jpg",
        "r2Url": "media/sujets/S-73/S73-01-tournant-metallurgique-v-1150-av-j.jpg",
        "code": "01 · Tournant metallurg.",
        "fileName": "S73-01-tournant-metallurgique-v-1150-av-j.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le tournant metallurgique (v. 1150 av. J.-C.) : forgerons chypriotes et levantins martelant le minerai de fer local faute d'etain",
        "labelEn": "Le tournant metallurgique (v. 1150 av. J.-C.) : forgerons chypriotes et levantins martelant le minerai de fer local faute d'etain"
      },
      {
        "driveId": "media/sujets/S-73/S73-02-familles-fuyant-cites-palatiales-incendi.jpg",
        "r2Url": "media/sujets/S-73/S73-02-familles-fuyant-cites-palatiales-incendi.jpg",
        "code": "02 · ★ Familles fuyant",
        "fileName": "S73-02-familles-fuyant-cites-palatiales-incendi.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Familles fuyant les cites palatiales incendiees avec boeufs, semences et enfants vers les villages refuges des collines",
        "labelEn": "Familles fuyant les cites palatiales incendiees avec boeufs, semences et enfants vers les villages refuges des collines"
      },
      {
        "driveId": "media/sujets/S-73/S73-03-avant-tempete-v-1220-av-j.jpg",
        "r2Url": "media/sujets/S-73/S73-03-avant-tempete-v-1220-av-j.jpg",
        "code": "03 · Avant la tempete",
        "fileName": "S73-03-avant-tempete-v-1220-av-j.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Avant la tempete (v. 1220 av. J.-C.) : navire marchand cananeen dechargeant lingots de cuivre peau-de-boeuf et etain a Ougarit",
        "labelEn": "Avant la tempete (v. 1220 av. J.-C.) : navire marchand cananeen dechargeant lingots de cuivre peau-de-boeuf et etain a Ougarit"
      },
      {
        "driveId": "media/sujets/S-73/S73-04-atelier-palatial-age-bronze-pesee-exacte.jpg",
        "r2Url": "media/sujets/S-73/S73-04-atelier-palatial-age-bronze-pesee-exacte.jpg",
        "code": "04 · Pesee exacte",
        "fileName": "S73-04-atelier-palatial-age-bronze-pesee-exacte.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier palatial de l'age du bronze : pesee exacte de neuf parts de cuivre et d'une part d'etain importe pour couler le bronze",
        "labelEn": "Atelier palatial de l'age du bronze : pesee exacte de neuf parts de cuivre et d'une part d'etain importe pour couler le bronze"
      },
      {
        "driveId": "media/sujets/S-73/S73-05-mega-secheresse-mediterranee-orientale-v.jpg",
        "r2Url": "media/sujets/S-73/S73-05-mega-secheresse-mediterranee-orientale-v.jpg",
        "code": "05 · Paysans devant",
        "fileName": "S73-05-mega-secheresse-mediterranee-orientale-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mega-secheresse en Mediterranee orientale (v. 1190 av. J.-C.) : paysans devant les epis d'orge brules et les silos presque vides",
        "labelEn": "Mega-secheresse en Mediterranee orientale (v. 1190 av. J.-C.) : paysans devant les epis d'orge brules et les silos presque vides"
      },
      {
        "driveId": "media/sujets/S-73/S73-06-dernieres-lettres-ougarit-v-1185-av.jpg",
        "r2Url": "media/sujets/S-73/S73-06-dernieres-lettres-ougarit-v-1185-av.jpg",
        "code": "06 · Tablettes cuneifor.",
        "fileName": "S73-06-dernieres-lettres-ougarit-v-1185-av.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les dernieres lettres d'Ougarit (v. 1185 av. J.-C.) : tablettes cuneiformes d'alerte maritime durcies par l'incendie du palais",
        "labelEn": "Les dernieres lettres d'Ougarit (v. 1185 av. J.-C.) : tablettes cuneiformes d'alerte maritime durcies par l'incendie du palais"
      },
      {
        "driveId": "media/sujets/S-73/S73-07-flotte-migratrice-peuples-mer-proues-tet.jpg",
        "r2Url": "media/sujets/S-73/S73-07-flotte-migratrice-peuples-mer-proues-tet.jpg",
        "code": "07 · Flotte migratrice",
        "fileName": "S73-07-flotte-migratrice-peuples-mer-proues-tet.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flotte migratrice des Peuples de la Mer aux proues a tete d'oiseau approchant d'un rivage de Mediterranee orientale (v. 1180 av. J.-C.)",
        "labelEn": "Flotte migratrice des Peuples de la Mer aux proues a tete d'oiseau approchant d'un rivage de Mediterranee orientale (v. 1180 av. J.-C.)"
      },
      {
        "driveId": "media/sujets/S-73/S73-08-destruction-sismique-effondrement-partie.jpg",
        "r2Url": "media/sujets/S-73/S73-08-destruction-sismique-effondrement-partie.jpg",
        "code": "08 · Destruction sismiq.",
        "fileName": "S73-08-destruction-sismique-effondrement-partie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Destruction sismique et effondrement partiel d'une galerie cyclopeenne a Tirynthe / Mycenes a la fin du XIIIe s. av. J.-C.",
        "labelEn": "Destruction sismique et effondrement partiel d'une galerie cyclopeenne a Tirynthe / Mycenes a la fin du XIIIe s. av. J.-C."
      },
      {
        "driveId": "media/sujets/S-73/S73-09-nouvelle-autonomie-villageoise-collines.jpg",
        "r2Url": "media/sujets/S-73/S73-09-nouvelle-autonomie-villageoise-collines.jpg",
        "code": "09 · Citernes enduites.",
        "fileName": "S73-09-nouvelle-autonomie-villageoise-collines.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nouvelle autonomie villageoise dans les collines (XIIe s. av. J.-C.) : citernes enduites, jarres a collerette, lentilles, figues et pain d'orge",
        "labelEn": "Nouvelle autonomie villageoise dans les collines (XIIe s. av. J.-C.) : citernes enduites, jarres a collerette, lentilles, figues et pain d'orge"
      },
      {
        "driveId": "media/sujets/S-73/S73-10-renaissance-simplifiee-marchands-marins.jpg",
        "r2Url": "media/sujets/S-73/S73-10-renaissance-simplifiee-marchands-marins.jpg",
        "code": "10 · Renaissance simpli.",
        "fileName": "S73-10-renaissance-simplifiee-marchands-marins.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Renaissance simplifiee : marchands marins tracant a l'encre les vingt-deux lettres de l'alphabet phenicien au lieu du cuneiforme",
        "labelEn": "Renaissance simplifiee : marchands marins tracant a l'encre les vingt-deux lettres de l'alphabet phenicien au lieu du cuneiforme"
      }
    ],
    "code": "S-73",
    "title": "Effondrement de l’âge du bronze",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment les grands royaumes interconnectés de Méditerranée orientale se sont-ils effondrés en une seule génération vers douze cents avant notre ère ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Méditerranée orientale, autour de 1200 av. n. è.",
    "approach": "Avant la crise, palais mycéniens, cités levantines comme Ougarit, empire hittite et Égypte dépendent d'un réseau maritime fragile mariant le cuivre de Chypre à l'étain venu d'Asie centrale.",
    "site": "Ougarit, Mycènes et Hattusa, Méditerranée orientale",
    "mapPlan": "Bassin égéen et Levant → routes maritimes du cuivre et de l'étain → sites palatiaux détruits vers 1200 av. n. è.",
    "howTo": "Sécheresses prolongées attestées par les pollens, séismes en série, révoltes internes et raids maritimes des Peuples de la Mer coupent les routes de l'étain et paralysent l'économie des palais.",
    "lat": 35.602,
    "lon": 35.785,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-79/S79-01-gobekli-tepe-avant-agriculture-savoir-fa.jpg",
        "r2Url": "media/sujets/S-79/S79-01-gobekli-tepe-avant-agriculture-savoir-fa.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S79-01-gobekli-tepe-avant-agriculture-savoir-fa.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Göbekli Tepe · Avant l'agriculture ? : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Göbekli Tepe · Avant l'agriculture ? : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-79/S79-02-centaines-chasseurs-cueilleurs-calant-hi.jpg",
        "r2Url": "media/sujets/S-79/S79-02-centaines-chasseurs-cueilleurs-calant-hi.jpg",
        "code": "02 · Centaines de chass.",
        "fileName": "S79-02-centaines-chasseurs-cueilleurs-calant-hi.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centaines de chasseurs-cueilleurs calant et hissant sur rondins de chene sauvage un pilier en T vers l'Enceinte D",
        "labelEn": "Centaines de chasseurs-cueilleurs calant et hissant sur rondins de chene sauvage un pilier en T vers l'Enceinte D"
      },
      {
        "driveId": "media/sujets/S-79/S79-03-grand-festin-chantier-poterie-v-9500.jpg",
        "r2Url": "media/sujets/S-79/S79-03-grand-festin-chantier-poterie-v-9500.jpg",
        "code": "03 · Gazelles roties",
        "fileName": "S79-03-grand-festin-chantier-poterie-v-9500.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le grand festin de chantier sans poterie (v. 9500 av. J.-C.) : gazelles roties et bouillie d'engrain sauvage dans les cuves de calcaire",
        "labelEn": "Le grand festin de chantier sans poterie (v. 9500 av. J.-C.) : gazelles roties et bouillie d'engrain sauvage dans les cuves de calcaire"
      },
      {
        "driveId": "media/sujets/S-79/S79-04-gobekli-tepe-avant-agriculture-artisans.jpg",
        "r2Url": "media/sujets/S-79/S79-04-gobekli-tepe-avant-agriculture-artisans.jpg",
        "code": "04 · Artisans et bâtiss.",
        "fileName": "S79-04-gobekli-tepe-avant-agriculture-artisans.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Göbekli Tepe · Avant l'agriculture ? : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Göbekli Tepe · Avant l'agriculture ? : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-79/S79-05-gobekli-tepe-avant-agriculture-artisans.jpg",
        "r2Url": "media/sujets/S-79/S79-05-gobekli-tepe-avant-agriculture-artisans.jpg",
        "code": "05 · Artisans et bâtiss.",
        "fileName": "S79-05-gobekli-tepe-avant-agriculture-artisans.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Göbekli Tepe · Avant l'agriculture ? : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Göbekli Tepe · Avant l'agriculture ? : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-79/S79-06-vue-large-depuis-haute-crete-blanche.jpg",
        "r2Url": "media/sujets/S-79/S79-06-vue-large-depuis-haute-crete-blanche.jpg",
        "code": "06 · ★ Vue large depuis",
        "fileName": "S79-06-vue-large-depuis-haute-crete-blanche.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue large depuis la haute crete blanche de Gobekli Tepe dominant l'immense plaine d'Harran parcourue de troupeaux de gazelles",
        "labelEn": "Vue large depuis la haute crete blanche de Gobekli Tepe dominant l'immense plaine d'Harran parcourue de troupeaux de gazelles"
      },
      {
        "driveId": "media/sujets/S-79/S79-07-enceinte-achevee-son-sol-etanche-terrazz.jpg",
        "r2Url": "media/sujets/S-79/S79-07-enceinte-achevee-son-sol-etanche-terrazz.jpg",
        "code": "07 · Enceinte D achevee",
        "fileName": "S79-07-enceinte-achevee-son-sol-etanche-terrazz.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'Enceinte D achevee sur son sol etanche en terrazzo de chaux brulee polie autour des deux grands piliers anthropomorphes",
        "labelEn": "L'Enceinte D achevee sur son sol etanche en terrazzo de chaux brulee polie autour des deux grands piliers anthropomorphes"
      },
      {
        "driveId": "media/sujets/S-79/S79-08-carriere-neolithique-preceramique-gobekl.jpg",
        "r2Url": "media/sujets/S-79/S79-08-carriere-neolithique-preceramique-gobekl.jpg",
        "code": "08 · Degagement d'un pi.",
        "fileName": "S79-08-carriere-neolithique-preceramique-gobekl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Carriere neolithique preceramique de Gobekli Tepe (v. 9500 av. J.-C.) : degagement d'un pilier en T de 16 tonnes au pic de silex",
        "labelEn": "Carriere neolithique preceramique de Gobekli Tepe (v. 9500 av. J.-C.) : degagement d'un pilier en T de 16 tonnes au pic de silex"
      },
      {
        "driveId": "media/sujets/S-79/S79-09-campement-saisonnier-clans-reunis-gobekl.jpg",
        "r2Url": "media/sujets/S-79/S79-09-campement-saisonnier-clans-reunis-gobekl.jpg",
        "code": "09 · Aines, meres porta.",
        "fileName": "S79-09-campement-saisonnier-clans-reunis-gobekl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement saisonnier des clans reunis sous Gobekli Tepe : aines, meres portant leurs bebes en peaux souples et enfants",
        "labelEn": "Campement saisonnier des clans reunis sous Gobekli Tepe : aines, meres portant leurs bebes en peaux souples et enfants"
      },
      {
        "driveId": "media/sujets/S-79/S79-10-gobekli-tepe-avant-agriculture-reconstit.jpg",
        "r2Url": "media/sujets/S-79/S79-10-gobekli-tepe-avant-agriculture-reconstit.jpg",
        "code": "10 · Reconstitution doc.",
        "fileName": "S79-10-gobekli-tepe-avant-agriculture-reconstit.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Göbekli Tepe · Avant l'agriculture ? : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Göbekli Tepe · Avant l'agriculture ? : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-79",
    "title": "Göbekli Tepe",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment des chasseurs-cueilleurs ont-ils taillé et dressé des piliers de calcaire de seize tonnes il y a onze mille cinq cents ans, avant même l'invention de la poterie et du métal ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Sud-est de l’Anatolie, Néolithique précéramique",
    "approach": "Au dixième millénaire avant notre ère, sur une crête calcaire de Haute-Mésopotamie dominant la plaine d'Harran, des groupes nomades se réunissent pour bâtir les enceintes circulaires de Göbekli Tepe.",
    "site": "Göbekli Tepe, près de Şanlıurfa, sud-est de la Türkiye",
    "mapPlan": "Haute-Mésopotamie → plateau de Şanlıurfa → colline de Göbekli Tepe",
    "howTo": "Armés uniquement de pics en silex, de coins de bois mouillés et de leviers, ils dégagent des monolithes en forme de T dans le plateau rocheux et les hissent sur rondins jusqu'aux socles creusés dans le roc.",
    "lat": 37.223,
    "lon": 38.922,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-74/S74-01-mayas-maitrise-eau-savoir-faire-techniqu.jpg",
        "r2Url": "media/sujets/S-74/S74-01-mayas-maitrise-eau-savoir-faire-techniqu.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S74-01-mayas-maitrise-eau-savoir-faire-techniqu.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Mayas et la maîtrise de l'eau : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les Mayas et la maîtrise de l'eau : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-74/S74-02-mayas-maitrise-eau-transport-materiaux-v.jpg",
        "r2Url": "media/sujets/S-74/S74-02-mayas-maitrise-eau-transport-materiaux-v.jpg",
        "code": "02 · Transport des maté.",
        "fileName": "S74-02-mayas-maitrise-eau-transport-materiaux-v.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Mayas et la maîtrise de l'eau : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Les Mayas et la maîtrise de l'eau : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-74/S74-03-averse-tropicale-tikal-viiie-s-ruisselle.jpg",
        "r2Url": "media/sujets/S-74/S74-03-averse-tropicale-tikal-viiie-s-ruisselle.jpg",
        "code": "03 · ★ Averse tropicale",
        "fileName": "S74-03-averse-tropicale-tikal-viiie-s-ruisselle.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Averse tropicale sur Tikal (VIIIe s.) : ruissellement de l'eau sur les places inclinees en stuc vers les canaux et reservoirs aguadas",
        "labelEn": "Averse tropicale sur Tikal (VIIIe s.) : ruissellement de l'eau sur les places inclinees en stuc vers les canaux et reservoirs aguadas"
      },
      {
        "driveId": "media/sujets/S-74/S74-04-ingenieurs-hydrauliciens-mayas-entretena.jpg",
        "r2Url": "media/sujets/S-74/S74-04-ingenieurs-hydrauliciens-mayas-entretena.jpg",
        "code": "04 · Ingenieurs hydraul.",
        "fileName": "S74-04-ingenieurs-hydrauliciens-mayas-entretena.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingenieurs hydrauliciens mayas entretenant le bassin de filtration au sable de quartz et a la zeolithe du reservoir Corriental",
        "labelEn": "Ingenieurs hydrauliciens mayas entretenant le bassin de filtration au sable de quartz et a la zeolithe du reservoir Corriental"
      },
      {
        "driveId": "media/sujets/S-74/S74-05-cuisine-familiale-maya-viiie-s-mouture.jpg",
        "r2Url": "media/sujets/S-74/S74-05-cuisine-familiale-maya-viiie-s-mouture.jpg",
        "code": "05 · Cuisine familiale.",
        "fileName": "S74-05-cuisine-familiale-maya-viiie-s-mouture.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine familiale maya (VIIIe s.) : mouture du mais sur metate de basalte, tamales cuits a la vapeur, courges et cacao battu",
        "labelEn": "Cuisine familiale maya (VIIIe s.) : mouture du mais sur metate de basalte, tamales cuits a la vapeur, courges et cacao battu"
      },
      {
        "driveId": "media/sujets/S-74/S74-06-jardins-intensifs-buttes-drainees-bajos.jpg",
        "r2Url": "media/sujets/S-74/S74-06-jardins-intensifs-buttes-drainees-bajos.jpg",
        "code": "06 · Culture associee m.",
        "fileName": "S74-06-jardins-intensifs-buttes-drainees-bajos.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Jardins intensifs sur buttes drainees (bajos) autour de Tikal : culture associee mais, haricots grimpants, courges et cacaoyers",
        "labelEn": "Jardins intensifs sur buttes drainees (bajos) autour de Tikal : culture associee mais, haricots grimpants, courges et cacaoyers"
      },
      {
        "driveId": "media/sujets/S-74/S74-07-mayas-maitrise-eau-vie-familiale-interge.jpg",
        "r2Url": "media/sujets/S-74/S74-07-mayas-maitrise-eau-vie-familiale-interge.jpg",
        "code": "07 · Vie familiale inte.",
        "fileName": "S74-07-mayas-maitrise-eau-vie-familiale-interge.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Mayas et la maîtrise de l'eau : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les Mayas et la maîtrise de l'eau : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-74/S74-08-mayas-maitrise-eau-reconstitution-docume.jpg",
        "r2Url": "media/sujets/S-74/S74-08-mayas-maitrise-eau-reconstitution-docume.jpg",
        "code": "08 · Reconstitution doc.",
        "fileName": "S74-08-mayas-maitrise-eau-reconstitution-docume.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Mayas et la maîtrise de l'eau : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Mayas et la maîtrise de l'eau : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-74/S74-09-citerne-domestique-souterraine-forme-bou.jpg",
        "r2Url": "media/sujets/S-74/S74-09-citerne-domestique-souterraine-forme-bou.jpg",
        "code": "09 · Citerne domestique.",
        "fileName": "S74-09-citerne-domestique-souterraine-forme-bou.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Citerne domestique souterraine en forme de bouteille (chultun) creusee dans le calcaire sous une cour d'habitation maya",
        "labelEn": "Citerne domestique souterraine en forme de bouteille (chultun) creusee dans le calcaire sous une cour d'habitation maya"
      },
      {
        "driveId": "media/sujets/S-74/S74-10-carriere-calcaire-taillee-pierre-metal-a.jpg",
        "r2Url": "media/sujets/S-74/S74-10-carriere-calcaire-taillee-pierre-metal-a.jpg",
        "code": "10 · Carrière de calcai.",
        "fileName": "S74-10-carriere-calcaire-taillee-pierre-metal-a.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Carrière de calcaire taillée à la pierre sans métal et aménagée en réservoir d'eau à Tikal (VIIIe s.)",
        "labelEn": "Carrière de calcaire taillée à la pierre sans métal et aménagée en réservoir d'eau à Tikal (VIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-74/S74-11-four-chaux-plein-air-calera-preparer.jpg",
        "r2Url": "media/sujets/S-74/S74-11-four-chaux-plein-air-calera-preparer.jpg",
        "code": "11 · Four à chaux",
        "fileName": "S74-11-four-chaux-plein-air-calera-preparer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Four à chaux en plein air (calera) pour préparer l'enduit de stuc imperméable des places de Tikal (VIIIe s.)",
        "labelEn": "Four à chaux en plein air (calera) pour préparer l'enduit de stuc imperméable des places de Tikal (VIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-74/S74-12-marche-echanges-portiques-tikal-feves-ca.jpg",
        "r2Url": "media/sujets/S-74/S74-12-marche-echanges-portiques-tikal-feves-ca.jpg",
        "code": "12 · Fèves de cacao,",
        "fileName": "S74-12-marche-echanges-portiques-tikal-feves-ca.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marché d'échanges sous les portiques de Tikal : fèves de cacao, sel marin, obsidienne et jade (VIIIe s.)",
        "labelEn": "Marché d'échanges sous les portiques de Tikal : fèves de cacao, sel marin, obsidienne et jade (VIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-74/S74-13-atelier-familial-potiers-mayas-montage-c.jpg",
        "r2Url": "media/sujets/S-74/S74-13-atelier-familial-potiers-mayas-montage-c.jpg",
        "code": "13 · Montage au colombin",
        "fileName": "S74-13-atelier-familial-potiers-mayas-montage-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier familial de potiers mayas : montage au colombin sans tour et décor polychrome (VIIIe s.)",
        "labelEn": "Atelier familial de potiers mayas : montage au colombin sans tour et décor polychrome (VIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-74/S74-14-grande-secheresse-fin-ixe-siecle-tikal.jpg",
        "r2Url": "media/sujets/S-74/S74-14-grande-secheresse-fin-ixe-siecle-tikal.jpg",
        "code": "14 · Puisage au fond",
        "fileName": "S74-14-grande-secheresse-fin-ixe-siecle-tikal.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande sécheresse de la fin du IXe siècle à Tikal : puisage au fond d'un réservoir aguada craquelé (v. 870)",
        "labelEn": "Grande sécheresse de la fin du IXe siècle à Tikal : puisage au fond d'un réservoir aguada craquelé (v. 870)"
      },
      {
        "driveId": "media/sujets/S-74/S74-15-mayas-maitrise-eau-reconstitution-docume.jpg",
        "r2Url": "media/sujets/S-74/S74-15-mayas-maitrise-eau-reconstitution-docume.jpg",
        "code": "15 · Reconstitution doc.",
        "fileName": "S74-15-mayas-maitrise-eau-reconstitution-docume.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Mayas et la maîtrise de l'eau : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Mayas et la maîtrise de l'eau : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-74",
    "title": "Mayas",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment les grandes cités mayas comme Tikal prospéraient-elles au cœur d'une jungle tropicale totalement dépourvue de rivières permanentes en saison sèche ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Basses terres mayas, transition classique–postclassique",
    "approach": "À l'époque classique, entre le troisième et le neuvième siècle dans le Petén, le sol calcaire poreux absorbe aussitôt la pluie, laissant des dizaines de milliers d'habitants sans cours d'eau pendant cinq mois.",
    "site": "Tikal et Calakmul, bassin du Petén, Guatemala / Mexique",
    "mapPlan": "Mésoamérique → péninsule du Yucatán → forêts du Petén → cités de Tikal et Calakmul",
    "howTo": "Les architectes transforment les vastes places enduites de stuc de chaux en entonnoirs géants : chaque averse ruisselle par des canaux filtrés au sable de quartz et à la zéolithe vers d'immenses réservoirs étanches, les aguadas.",
    "lat": 17.222,
    "lon": -89.623,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-78/S78-01-nabateens-maitres-eau-desert-savoir-fair.jpg",
        "r2Url": "media/sujets/S-78/S78-01-nabateens-maitres-eau-desert-savoir-fair.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S78-01-nabateens-maitres-eau-desert-savoir-fair.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Nabatéens, maîtres de l'eau dans le désert : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les Nabatéens, maîtres de l'eau dans le désert : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-78/S78-02-tailleurs-nabateens-sculptant-facade-mon.jpg",
        "r2Url": "media/sujets/S-78/S78-02-tailleurs-nabateens-sculptant-facade-mon.jpg",
        "code": "02 · Tailleurs nabatéen.",
        "fileName": "S78-02-tailleurs-nabateens-sculptant-facade-mon.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tailleurs nabatéens sculptant une façade monumentale du haut vers le bas sur des corniches rocheuses à Pétra",
        "labelEn": "Tailleurs nabatéens sculptant une façade monumentale du haut vers le bas sur des corniches rocheuses à Pétra"
      },
      {
        "driveId": "media/sujets/S-78/S78-03-grand-jardin-bassin-plaisance-petra-pavi.jpg",
        "r2Url": "media/sujets/S-78/S78-03-grand-jardin-bassin-plaisance-petra-pavi.jpg",
        "code": "03 · ★ Pavillon sur l'e.",
        "fileName": "S78-03-grand-jardin-bassin-plaisance-petra-pavi.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le Grand Jardin et Bassin de plaisance de Pétra : pavillon sur l'eau, vergers irrigués de grenadiers et dignitaires nabatéens",
        "labelEn": "Le Grand Jardin et Bassin de plaisance de Pétra : pavillon sur l'eau, vergers irrigués de grenadiers et dignitaires nabatéens"
      },
      {
        "driveId": "media/sujets/S-78/S78-04-hydrauliciens-nabateens-scellant-mortier.jpg",
        "r2Url": "media/sujets/S-78/S78-04-hydrauliciens-nabateens-scellant-mortier.jpg",
        "code": "04 · Hydrauliciens naba.",
        "fileName": "S78-04-hydrauliciens-nabateens-scellant-mortier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hydrauliciens nabatéens scellant au mortier de chaux les conduites en terre cuite encastrées dans la paroi du Siq à Pétra (Ier s.)",
        "labelEn": "Hydrauliciens nabatéens scellant au mortier de chaux les conduites en terre cuite encastrées dans la paroi du Siq à Pétra (Ier s.)"
      },
      {
        "driveId": "media/sujets/S-78/S78-05-barrage-nabateen-pierre-taille-detournan.jpg",
        "r2Url": "media/sujets/S-78/S78-05-barrage-nabateen-pierre-taille-detournan.jpg",
        "code": "05 · Barrage nabatéen",
        "fileName": "S78-05-barrage-nabateen-pierre-taille-detournan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Barrage nabatéen en pierre de taille détournant une crue éclair hivernale dans un tunnel de dérivation à l'entrée de Pétra",
        "labelEn": "Barrage nabatéen en pierre de taille détournant une crue éclair hivernale dans un tunnel de dérivation à l'entrée de Pétra"
      },
      {
        "driveId": "media/sujets/S-78/S78-06-nabateens-maitres-eau-desert-implantatio.jpg",
        "r2Url": "media/sujets/S-78/S78-06-nabateens-maitres-eau-desert-implantatio.jpg",
        "code": "06 · Implantation géogr.",
        "fileName": "S78-06-nabateens-maitres-eau-desert-implantatio.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Nabatéens, maîtres de l'eau dans le désert : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Les Nabatéens, maîtres de l'eau dans le désert : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-78/S78-07-grande-caravane-dromadaires-charges-sacs.jpg",
        "r2Url": "media/sujets/S-78/S78-07-grande-caravane-dromadaires-charges-sacs.jpg",
        "code": "07 · Grande caravane",
        "fileName": "S78-07-grande-caravane-dromadaires-charges-sacs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande caravane de dromadaires chargés de sacs d'encens d'Arabie du Sud débouchant sur la voie à colonnades de Pétra",
        "labelEn": "Grande caravane de dromadaires chargés de sacs d'encens d'Arabie du Sud débouchant sur la voie à colonnades de Pétra"
      },
      {
        "driveId": "media/sujets/S-78/S78-08-marchand-aromates-potier-petra-resine-en.jpg",
        "r2Url": "media/sujets/S-78/S78-08-marchand-aromates-potier-petra-resine-en.jpg",
        "code": "08 · Résine d'encens",
        "fileName": "S78-08-marchand-aromates-potier-petra-resine-en.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marchand d'aromates et potier à Pétra : résine d'encens sur balance de bronze et coupes en céramique nabatéenne fine comme une coquille d'œuf",
        "labelEn": "Marchand d'aromates et potier à Pétra : résine d'encens sur balance de bronze et coupes en céramique nabatéenne fine comme une coquille d'œuf"
      },
      {
        "driveId": "media/sujets/S-78/S78-09-nabateens-maitres-eau-desert-vie-materie.jpg",
        "r2Url": "media/sujets/S-78/S78-09-nabateens-maitres-eau-desert-vie-materie.jpg",
        "code": "09 · Vie matérielle, ge.",
        "fileName": "S78-09-nabateens-maitres-eau-desert-vie-materie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Nabatéens, maîtres de l'eau dans le désert : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Les Nabatéens, maîtres de l'eau dans le désert : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-78/S78-10-nabateens-maitres-eau-desert-vie-familia.jpg",
        "r2Url": "media/sujets/S-78/S78-10-nabateens-maitres-eau-desert-vie-familia.jpg",
        "code": "10 · Vie familiale inte.",
        "fileName": "S78-10-nabateens-maitres-eau-desert-vie-familia.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Nabatéens, maîtres de l'eau dans le désert : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les Nabatéens, maîtres de l'eau dans le désert : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-78/S78-11-nabateens-maitres-eau-desert-reconstitut.jpg",
        "r2Url": "media/sujets/S-78/S78-11-nabateens-maitres-eau-desert-reconstitut.jpg",
        "code": "11 · Reconstitution doc.",
        "fileName": "S78-11-nabateens-maitres-eau-desert-reconstitut.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les Nabatéens, maîtres de l'eau dans le désert : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les Nabatéens, maîtres de l'eau dans le désert : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-78",
    "title": "Nabatéens",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment le peuple caravanier des Nabatéens a-t-il fait jaillir fontaines, jardins et bassins au cœur d'un canyon désertique à Pétra ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pétra et routes caravanières, Antiquité",
    "approach": "Entre le premier siècle avant notre ère et le premier siècle après, Pétra contrôle les caravanes d'encens et de myrrhe d'Arabie au milieu de gorges arides menacées par de brutales crues éclair.",
    "site": "Pétra, monts de Shara, Jordanie",
    "mapPlan": "Proche-Orient → vallée de la mer Morte → défilé du Siq et bassin de Pétra",
    "howTo": "Les hydrauliciens nabatéens détournent les torrents par des barrages de maçonnerie, creusent des rigoles couvertes le long du défilé du Siq et posent des conduites en terre cuite sous pression jusqu'aux citernes.",
    "lat": 30.328,
    "lon": 35.444,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-11/S11-01-pompei-avant-cendre-savoir-faire-techniq.jpg",
        "r2Url": "media/sujets/S-11/S11-01-pompei-avant-cendre-savoir-faire-techniq.jpg",
        "code": "01 · Pompéi · Avant",
        "fileName": "S11-01-pompei-avant-cendre-savoir-faire-techniq.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pompéi · Avant la cendre : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Pompéi · Avant la cendre : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-11/S11-02-pompei-avant-cendre-artisans-batisseurs.jpg",
        "r2Url": "media/sujets/S-11/S11-02-pompei-avant-cendre-artisans-batisseurs.jpg",
        "code": "02 · Pompéi · Avant",
        "fileName": "S11-02-pompei-avant-cendre-artisans-batisseurs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pompéi · Avant la cendre : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Pompéi · Avant la cendre : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-11/S11-03-port-fluvial-pompei-sarno-dechargement-n.jpg",
        "r2Url": "media/sujets/S-11/S11-03-port-fluvial-pompei-sarno-dechargement-n.jpg",
        "code": "03 · Déchargement des n.",
        "fileName": "S11-03-port-fluvial-pompei-sarno-dechargement-n.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au port fluvial de Pompéi sur le Sarno : déchargement des navires marchands à voile carrée vers les charrettes à mules",
        "labelEn": "Au port fluvial de Pompéi sur le Sarno : déchargement des navires marchands à voile carrée vers les charrettes à mules"
      },
      {
        "driveId": "media/sujets/S-11/S11-04-pompei-avant-cendre-artisans-batisseurs.jpg",
        "r2Url": "media/sujets/S-11/S11-04-pompei-avant-cendre-artisans-batisseurs.jpg",
        "code": "04 · Pompéi · Avant",
        "fileName": "S11-04-pompei-avant-cendre-artisans-batisseurs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pompéi · Avant la cendre : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Pompéi · Avant la cendre : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-11/S11-05-vie-familiale-atrium-peristyle-domus-pom.jpg",
        "r2Url": "media/sujets/S-11/S11-05-vie-familiale-atrium-peristyle-domus-pom.jpg",
        "code": "05 · ★ Grand-père, mère.",
        "fileName": "S11-05-vie-familiale-atrium-peristyle-domus-pom.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie familiale dans l'atrium et le péristyle d'une domus de Pompéi : grand-père, mère enceinte, nourrice avec bébé et enfants",
        "labelEn": "Vie familiale dans l'atrium et le péristyle d'une domus de Pompéi : grand-père, mère enceinte, nourrice avec bébé et enfants"
      },
      {
        "driveId": "media/sujets/S-11/S11-06-pompei-avant-cendre-implantation-geograp.jpg",
        "r2Url": "media/sujets/S-11/S11-06-pompei-avant-cendre-implantation-geograp.jpg",
        "code": "06 · Pompéi · Avant",
        "fileName": "S11-06-pompei-avant-cendre-implantation-geograp.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pompéi · Avant la cendre : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Pompéi · Avant la cendre : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-11/S11-07-comptoir-rue-chaud-thermopolium-pompei-7.jpg",
        "r2Url": "media/sujets/S-11/S11-07-comptoir-rue-chaud-thermopolium-pompei-7.jpg",
        "code": "07 · Jarres dolia encas.",
        "fileName": "S11-07-comptoir-rue-chaud-thermopolium-pompei-7.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Comptoir de rue chaud (thermopolium) à Pompéi en 78 : jarres dolia encastrées, lentilles, poisson au garum, olives et vin",
        "labelEn": "Comptoir de rue chaud (thermopolium) à Pompéi en 78 : jarres dolia encastrées, lentilles, poisson au garum, olives et vin"
      },
      {
        "driveId": "media/sujets/S-11/S11-08-boulangerie-romaine-pistrinum-pompei-meu.jpg",
        "r2Url": "media/sujets/S-11/S11-08-boulangerie-romaine-pistrinum-pompei-meu.jpg",
        "code": "08 · Meules sablier",
        "fileName": "S11-08-boulangerie-romaine-pistrinum-pompei-meu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulangerie romaine (pistrinum) à Pompéi : meules sablier en lave tournées par un âne et enfournement des miches panis quadratus",
        "labelEn": "Boulangerie romaine (pistrinum) à Pompéi : meules sablier en lave tournées par un âne et enfournement des miches panis quadratus"
      },
      {
        "driveId": "media/sujets/S-11/S11-09-interieur-chateau-eau-castellum-aquae-po.jpg",
        "r2Url": "media/sujets/S-11/S11-09-interieur-chateau-eau-castellum-aquae-po.jpg",
        "code": "09 · Grilles de filtrage",
        "fileName": "S11-09-interieur-chateau-eau-castellum-aquae-po.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Intérieur du château d'eau (Castellum Aquae) de Pompéi : grilles de filtrage en bronze et trois conduites maîtresses en plomb",
        "labelEn": "Intérieur du château d'eau (Castellum Aquae) de Pompéi : grilles de filtrage en bronze et trois conduites maîtresses en plomb"
      },
      {
        "driveId": "media/sujets/S-11/S11-10-pompei-avant-cendre-reconstitution-docum.jpg",
        "r2Url": "media/sujets/S-11/S11-10-pompei-avant-cendre-reconstitution-docum.jpg",
        "code": "10 · Pompéi · Avant",
        "fileName": "S11-10-pompei-avant-cendre-reconstitution-docum.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pompéi · Avant la cendre : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Pompéi · Avant la cendre : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-11",
    "title": "Pompéi",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment fonctionnait concrètement la vie quotidienne d'une ville romaine ordinaire la veille de l'éruption du Vésuve en soixante-dix-neuf ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Campanie romaine, Ier siècle de n. è.",
    "approach": "Au premier siècle en Campanie, Pompéi bouillonne d'ateliers, de boulangeries et de comptoirs de rue le long de voies pavées de basalte traversées par de hauts blocs-passages pour piétons.",
    "site": "Pompéi, Campanie, Italie",
    "mapPlan": "Golfe de Naples → pied du Vésuve → tracé des remparts et des decumani de Pompéi",
    "howTo": "Depuis le château d'eau situé au point haut de la cité, des tuyaux de plomb répartissent l'eau de l'aqueduc vers les fontaines publiques de chaque carrefour, les thermes et les maisons à atrium.",
    "lat": 40.75,
    "lon": 14.487,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-76/S76-01-savoir-faire-faute-poterie-fer-taille.jpg",
        "r2Url": "media/sujets/S-76/S76-01-savoir-faire-faute-poterie-fer-taille.jpg",
        "code": "01 · Taille",
        "fileName": "S76-01-savoir-faire-faute-poterie-fer-taille.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Savoir-faire faute de poterie et de fer : taille de la stéatite tendre en marmites et pesons pour le métier à tisser vertical",
        "labelEn": "Savoir-faire faute de poterie et de fer : taille de la stéatite tendre en marmites et pesons pour le métier à tisser vertical"
      },
      {
        "driveId": "media/sujets/S-76/S76-02-batisseurs-nordiques-groenland-xiie-s-el.jpg",
        "r2Url": "media/sujets/S-76/S76-02-batisseurs-nordiques-groenland-xiie-s-el.jpg",
        "code": "02 · Bâtisseurs nordiqu.",
        "fileName": "S76-02-batisseurs-nordiques-groenland-xiie-s-el.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bâtisseurs nordiques du Groenland (XIIe s.) élevant les murs isolants d'un mètre cinquante en mottes de tourbe et pierre autour de bois flotté",
        "labelEn": "Bâtisseurs nordiques du Groenland (XIIe s.) élevant les murs isolants d'un mètre cinquante en mottes de tourbe et pierre autour de bois flotté"
      },
      {
        "driveId": "media/sujets/S-76/S76-03-longue-nuit-polaire-brattahlid-aine-scul.jpg",
        "r2Url": "media/sujets/S-76/S76-03-longue-nuit-polaire-brattahlid-aine-scul.jpg",
        "code": "03 · ★ Aîné sculptant",
        "fileName": "S76-03-longue-nuit-polaire-brattahlid-aine-scul.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Longue nuit polaire à Brattahlid : aîné sculptant des pièces d'échecs en ivoire de morse, mère enceinte, bébé et enfants",
        "labelEn": "Longue nuit polaire à Brattahlid : aîné sculptant des pièces d'échecs en ivoire de morse, mère enceinte, bébé et enfants"
      },
      {
        "driveId": "media/sujets/S-76/S76-04-hivernage-ferme-centralisee-groenland-et.jpg",
        "r2Url": "media/sujets/S-76/S76-04-hivernage-ferme-centralisee-groenland-et.jpg",
        "code": "04 · L'étable dallée",
        "fileName": "S76-04-hivernage-ferme-centralisee-groenland-et.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hivernage dans une ferme centralisée du Groenland : l'étable dallée sous le même toit de tourbe partageant sa chaleur avec le foyer",
        "labelEn": "Hivernage dans une ferme centralisée du Groenland : l'étable dallée sous le même toit de tourbe partageant sa chaleur avec le foyer"
      },
      {
        "driveId": "media/sujets/S-76/S76-05-xive-siecle-fjord-englace-rencontre-entr.jpg",
        "r2Url": "media/sujets/S-76/S76-05-xive-siecle-fjord-englace-rencontre-entr.jpg",
        "code": "05 · Rencontre entre ch.",
        "fileName": "S76-05-xive-siecle-fjord-englace-rencontre-entr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "XIVe siècle sur un fjord englacé : rencontre entre chasseurs inuits de Thulé en kayaks de peau et pêcheurs nordiques en barque à clins",
        "labelEn": "XIVe siècle sur un fjord englacé : rencontre entre chasseurs inuits de Thulé en kayaks de peau et pêcheurs nordiques en barque à clins"
      },
      {
        "driveId": "media/sujets/S-76/S76-06-course-contre-hiver-aout-gardar-fauchage.jpg",
        "r2Url": "media/sujets/S-76/S76-06-course-contre-hiver-aout-gardar-fauchage.jpg",
        "code": "06 · Fauchage et séchage",
        "fileName": "S76-06-course-contre-hiver-aout-gardar-fauchage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Course contre l'hiver en août à Gardar : fauchage et séchage du foin vital sur les prés irrigués au pied des glaciers",
        "labelEn": "Course contre l'hiver en août à Gardar : fauchage et séchage du foin vital sur les prés irrigués au pied des glaciers"
      },
      {
        "driveId": "media/sujets/S-76/S76-07-navire-marchand-knarr-accostant-fjord-ig.jpg",
        "r2Url": "media/sujets/S-76/S76-07-navire-marchand-knarr-accostant-fjord-ig.jpg",
        "code": "07 · Embarquement des d.",
        "fileName": "S76-07-navire-marchand-knarr-accostant-fjord-ig.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Navire marchand knarr accostant au fjord d'Igaliku (Gardar) : embarquement des défenses de morse et cordages contre fer et bois",
        "labelEn": "Navire marchand knarr accostant au fjord d'Igaliku (Gardar) : embarquement des défenses de morse et cordages contre fer et bois"
      },
      {
        "driveId": "media/sujets/S-76/S76-08-repas-hiver-famille-nordique-groenland-l.jpg",
        "r2Url": "media/sujets/S-76/S76-08-repas-hiver-famille-nordique-groenland-l.jpg",
        "code": "08 · Laitage fermenté s.",
        "fileName": "S76-08-repas-hiver-famille-nordique-groenland-l.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas d'hiver d'une famille nordique au Groenland : laitage fermenté skyr en tonneau, morue séchée, viande de phoque et chaudron de stéatite",
        "labelEn": "Repas d'hiver d'une famille nordique au Groenland : laitage fermenté skyr en tonneau, morue séchée, viande de phoque et chaudron de stéatite"
      },
      {
        "driveId": "media/sujets/S-76/S76-09-devant-eglise-pierre-hvalsey-1408-rassem.jpg",
        "r2Url": "media/sujets/S-76/S76-09-devant-eglise-pierre-hvalsey-1408-rassem.jpg",
        "code": "09 · Rassemblement des.",
        "fileName": "S76-09-devant-eglise-pierre-hvalsey-1408-rassem.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Devant l'église en pierre de Hvalsey (1408) : rassemblement des derniers fermiers nordiques en robes de laine d'Herjolfsnes",
        "labelEn": "Devant l'église en pierre de Hvalsey (1408) : rassemblement des derniers fermiers nordiques en robes de laine d'Herjolfsnes"
      },
      {
        "driveId": "media/sujets/S-76/S76-10-refroidissement-petit-age-glaciaire-v-14.jpg",
        "r2Url": "media/sujets/S-76/S76-10-refroidissement-petit-age-glaciaire-v-14.jpg",
        "code": "10 · Banquise refermant",
        "fileName": "S76-10-refroidissement-petit-age-glaciaire-v-14.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Refroidissement du Petit Âge glaciaire (v. 1450) : banquise refermant le fjord devant une ferme de pierre et de tourbe désertée",
        "labelEn": "Refroidissement du Petit Âge glaciaire (v. 1450) : banquise refermant le fjord devant une ferme de pierre et de tourbe désertée"
      }
    ],
    "code": "S-76",
    "title": "Vikings du Groenland",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment des familles scandinaves ont-elles élevé du bétail et bâti des fermes au sud du Groenland pendant près de cinq siècles avant de disparaître ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Sud du Groenland, du Moyen Âge à la fin des établissements nordiques",
    "approach": "Fondés vers neuf cent quatre-vingt-cinq au fond des fjords abrités du sud du Groenland, les établissements nordiques prospèrent grâce aux pâturages d'été et au commerce très lucratif de l'ivoire de morse vers l'Europe.",
    "site": "Eystribyggð (Brattahlíð et Garðar), sud du Groenland",
    "mapPlan": "Atlantique Nord → mer du Labrador → fjords de Narsaq et Qaqortoq (Eystribyggð)",
    "howTo": "Pour affronter les longs hivers subarctiques sans forêts, ils entourent leurs maisons de charpente et de bois flotté d'épais murs isolants en mottes de tourbe et abritent vaches et moutons sous le même toit.",
    "lat": 61.158,
    "lon": -45.517,
    "linkedPlaceId": null,
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-13/S13-01-derinkuyu-cite-souterraine-savoir-faire.jpg",
        "r2Url": "media/sujets/S-13/S13-01-derinkuyu-cite-souterraine-savoir-faire.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S13-01-derinkuyu-cite-souterraine-savoir-faire.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Derinkuyu · La cité souterraine : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Derinkuyu · La cité souterraine : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-13/S13-02-derinkuyu-cite-souterraine-transport-mat.jpg",
        "r2Url": "media/sujets/S-13/S13-02-derinkuyu-cite-souterraine-transport-mat.jpg",
        "code": "02 · Transport des maté.",
        "fileName": "S13-02-derinkuyu-cite-souterraine-transport-mat.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Derinkuyu · La cité souterraine : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Derinkuyu · La cité souterraine : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-13/S13-03-coupe-geologique-architecturale-derinkuy.jpg",
        "r2Url": "media/sujets/S-13/S13-03-coupe-geologique-architecturale-derinkuy.jpg",
        "code": "03 · Dix-huit niveaux.",
        "fileName": "S13-03-coupe-geologique-architecturale-derinkuy.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe géologique et architecturale de Derinkuyu : dix-huit niveaux, portes-meules et puits jusqu'à la nappe",
        "labelEn": "Coupe géologique et architecturale de Derinkuyu : dix-huit niveaux, portes-meules et puits jusqu'à la nappe"
      },
      {
        "driveId": "media/sujets/S-13/S13-04-grande-salle-voutee-berceau-derinkuyu-an.jpg",
        "r2Url": "media/sujets/S-13/S13-04-grande-salle-voutee-berceau-derinkuyu-an.jpg",
        "code": "04 · ★ Un ancien enseig.",
        "fileName": "S13-04-grande-salle-voutee-berceau-derinkuyu-an.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande salle voûtée en berceau de Derinkuyu : un ancien enseignant la lecture aux enfants assis sur les banquettes de tuf",
        "labelEn": "La grande salle voûtée en berceau de Derinkuyu : un ancien enseignant la lecture aux enfants assis sur les banquettes de tuf"
      },
      {
        "driveId": "media/sujets/S-13/S13-05-verrouillage-niveau-derinkuyu-ixe-s-deux.jpg",
        "r2Url": "media/sujets/S-13/S13-05-verrouillage-niveau-derinkuyu-ixe-s-deux.jpg",
        "code": "05 · Deux hommes roulant",
        "fileName": "S13-05-verrouillage-niveau-derinkuyu-ixe-s-deux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Verrouillage d'un niveau de Derinkuyu (IXe s.) : deux hommes roulant la lourde porte-meule circulaire en tuf dans sa rainure",
        "labelEn": "Verrouillage d'un niveau de Derinkuyu (IXe s.) : deux hommes roulant la lourde porte-meule circulaire en tuf dans sa rainure"
      },
      {
        "driveId": "media/sujets/S-13/S13-06-pied-grand-puits-vertical-55-metres.jpg",
        "r2Url": "media/sujets/S-13/S13-06-pied-grand-puits-vertical-55-metres.jpg",
        "code": "06 · Arrivée d'air frais",
        "fileName": "S13-06-pied-grand-puits-vertical-55-metres.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au pied du grand puits vertical de 55 mètres de Derinkuyu : arrivée d'air frais du jour et puisage dans la nappe souterraine",
        "labelEn": "Au pied du grand puits vertical de 55 mètres de Derinkuyu : arrivée d'air frais du jour et puisage dans la nappe souterraine"
      },
      {
        "driveId": "media/sujets/S-13/S13-07-premier-sol-derinkuyu-surface-etables-ta.jpg",
        "r2Url": "media/sujets/S-13/S13-07-premier-sol-derinkuyu-surface-etables-ta.jpg",
        "code": "07 · Étables taillées",
        "fileName": "S13-07-premier-sol-derinkuyu-surface-etables-ta.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Premier sous-sol de Derinkuyu près de la surface : étables taillées dans le roc avec anneaux d'attache et mangeoires en pierre",
        "labelEn": "Premier sous-sol de Derinkuyu près de la surface : étables taillées dans le roc avec anneaux d'attache et mangeoires en pierre"
      },
      {
        "driveId": "media/sujets/S-13/S13-08-derinkuyu-cite-souterraine-vie-materiell.jpg",
        "r2Url": "media/sujets/S-13/S13-08-derinkuyu-cite-souterraine-vie-materiell.jpg",
        "code": "08 · Vie matérielle, ge.",
        "fileName": "S13-08-derinkuyu-cite-souterraine-vie-materiell.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Derinkuyu · La cité souterraine : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Derinkuyu · La cité souterraine : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-13/S13-09-chambre-provisions-pressoir-souterrain-d.jpg",
        "r2Url": "media/sujets/S-13/S13-09-chambre-provisions-pressoir-souterrain-d.jpg",
        "code": "09 · Jarres de blé",
        "fileName": "S13-09-chambre-provisions-pressoir-souterrain-d.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chambre des provisions et du pressoir souterrain de Derinkuyu : jarres de blé scellées, fromage sec, raisins secs et vin",
        "labelEn": "Chambre des provisions et du pressoir souterrain de Derinkuyu : jarres de blé scellées, fromage sec, raisins secs et vin"
      },
      {
        "driveId": "media/sujets/S-13/S13-10-famille-refugiee-calme-chambre-familiale.jpg",
        "r2Url": "media/sujets/S-13/S13-10-famille-refugiee-calme-chambre-familiale.jpg",
        "code": "10 · Grand-mère, mère e.",
        "fileName": "S13-10-famille-refugiee-calme-chambre-familiale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille réfugiée au calme dans une chambre familiale de Derinkuyu : grand-mère, mère enceinte, bébé et enfants sur tapis de laine",
        "labelEn": "Famille réfugiée au calme dans une chambre familiale de Derinkuyu : grand-mère, mère enceinte, bébé et enfants sur tapis de laine"
      },
      {
        "driveId": "media/sujets/S-13/S13-11-chapelle-cruciforme-byzantine-taillee-tu.jpg",
        "r2Url": "media/sujets/S-13/S13-11-chapelle-cruciforme-byzantine-taillee-tu.jpg",
        "code": "11 · Chapelle cruciform.",
        "fileName": "S13-11-chapelle-cruciforme-byzantine-taillee-tu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chapelle cruciforme byzantine taillée dans le tuf volcanique aux niveaux profonds de Derinkuyu (IXe s.)",
        "labelEn": "Chapelle cruciforme byzantine taillée dans le tuf volcanique aux niveaux profonds de Derinkuyu (IXe s.)"
      },
      {
        "driveId": "media/sujets/S-13/S13-12-cuisine-communautaire-souterraine-cuisso.jpg",
        "r2Url": "media/sujets/S-13/S13-12-cuisine-communautaire-souterraine-cuisso.jpg",
        "code": "12 · Cuisine communauta.",
        "fileName": "S13-12-cuisine-communautaire-souterraine-cuisso.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine communautaire souterraine et cuisson du pain plat au four tandir relié à un conduit d'air (IXe s.)",
        "labelEn": "Cuisine communautaire souterraine et cuisson du pain plat au four tandir relié à un conduit d'air (IXe s.)"
      },
      {
        "driveId": "media/sujets/S-13/S13-13-veilleur-byzantin-observant-couloir-exte.jpg",
        "r2Url": "media/sujets/S-13/S13-13-veilleur-byzantin-observant-couloir-exte.jpg",
        "code": "13 · Veilleur byzantin.",
        "fileName": "S13-13-veilleur-byzantin-observant-couloir-exte.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Veilleur byzantin observant le couloir extérieur par l'œilleton central d'une porte-meule en tuf (IXe s.)",
        "labelEn": "Veilleur byzantin observant le couloir extérieur par l'œilleton central d'une porte-meule en tuf (IXe s.)"
      },
      {
        "driveId": "media/sujets/S-13/S13-14-village-byzantin-cappadoce-crepuscule-bo.jpg",
        "r2Url": "media/sujets/S-13/S13-14-village-byzantin-cappadoce-crepuscule-bo.jpg",
        "code": "14 · Village byzantin",
        "fileName": "S13-14-village-byzantin-cappadoce-crepuscule-bo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Village byzantin de Cappadoce au crépuscule et bouches d'aération en pierre dissimulées sur le plateau (IXe s.)",
        "labelEn": "Village byzantin de Cappadoce au crépuscule et bouches d'aération en pierre dissimulées sur le plateau (IXe s.)"
      },
      {
        "driveId": "media/sujets/S-13/S13-15-redecouverte-historique-1963-cappadoce-h.jpg",
        "r2Url": "media/sujets/S-13/S13-15-redecouverte-historique-1963-cappadoce-h.jpg",
        "code": "15 · Un habitant abatta.",
        "fileName": "S13-15-redecouverte-historique-1963-cappadoce-h.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Redécouverte historique de 1963 en Cappadoce : un habitant abattant un muret de cave et révélant le couloir menant à Derinkuyu",
        "labelEn": "Redécouverte historique de 1963 en Cappadoce : un habitant abattant un muret de cave et révélant le couloir menant à Derinkuyu"
      }
    ],
    "code": "S-13",
    "title": "Derinkuyu",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment des milliers d'habitants pouvaient-ils vivre, respirer et abriter leur bétail à soixante mètres sous terre dans la cité souterraine de Derinkuyu ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Turquie",
    "approach": "En Cappadoce, sous un plateau de tuf volcanique tendre, les communautés d'époque byzantine agrandissent un labyrinthe de dix-huit niveaux reliés aux maisons du village pour se mettre à l'abri lors des incursions.",
    "site": "Derinkuyu, Cappadoce, province de Nevşehir, Türkiye",
    "mapPlan": "Plateau anatolien → Cappadoce → cônes de tuf volcanique et Derinkuyu",
    "howTo": "Plus de cinquante cheminées verticales profondes descendent jusqu'à la nappe phréatique, assurant à la fois l'eau potable hors d'atteinte de l'extérieur et un tirage d'air frais jusqu'aux galeries les plus basses.",
    "lat": 38.373,
    "lon": 34.735,
    "linkedPlaceId": null,
    "baseHearts": 29
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-16/S16-01-mai-1916-shackleton-worsley-crean-franch.jpg",
        "r2Url": "media/sujets/S-16/S16-01-mai-1916-shackleton-worsley-crean-franch.jpg",
        "code": "01 · Mai 1916",
        "fileName": "S16-01-mai-1916-shackleton-worsley-crean-franch.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mai 1916 : Shackleton, Worsley et Crean franchissant encordés les glaciers inexplorés de Géorgie du Sud vers Stromness",
        "labelEn": "Mai 1916 : Shackleton, Worsley et Crean franchissant encordés les glaciers inexplorés de Géorgie du Sud vers Stromness"
      },
      {
        "driveId": "media/sujets/S-16/S16-02-greve-glacee-ile-elephant-avril-1916.jpg",
        "r2Url": "media/sujets/S-16/S16-02-greve-glacee-ile-elephant-avril-1916.jpg",
        "code": "02 · ★ Le charpentier H.",
        "fileName": "S16-02-greve-glacee-ile-elephant-avril-1916.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur la grève glacée de l'île de l'Éléphant (avril 1916) : le charpentier Harry McNish rehaussant et pontant le James Caird",
        "labelEn": "Sur la grève glacée de l'île de l'Éléphant (avril 1916) : le charpentier Harry McNish rehaussant et pontant le James Caird"
      },
      {
        "driveId": "media/sujets/S-16/S16-03-trois-mats-bois-endurance-immobilise-cre.jpg",
        "r2Url": "media/sujets/S-16/S16-03-trois-mats-bois-endurance-immobilise-cre.jpg",
        "code": "03 · Trois-mâts en bois",
        "fileName": "S16-03-trois-mats-bois-endurance-immobilise-cre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le trois-mâts en bois Endurance immobilisé dans les crêtes de compression de la mer de Weddell (hiver austral 1915)",
        "labelEn": "Le trois-mâts en bois Endurance immobilisé dans les crêtes de compression de la mer de Weddell (hiver austral 1915)"
      },
      {
        "driveId": "media/sujets/S-16/S16-04-frank-hurley-triant-soudant-boites-fer.jpg",
        "r2Url": "media/sujets/S-16/S16-04-frank-hurley-triant-soudant-boites-fer.jpg",
        "code": "04 · Frank Hurley triant",
        "fileName": "S16-04-frank-hurley-triant-soudant-boites-fer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Frank Hurley triant et soudant dans des boîtes en fer-blanc les plaques photographiques en verre sauvées de l'eau glacée",
        "labelEn": "Frank Hurley triant et soudant dans des boîtes en fer-blanc les plaques photographiques en verre sauvées de l'eau glacée"
      },
      {
        "driveId": "media/sujets/S-16/S16-05-traversee-georgie-sud-mai-1916-frank.jpg",
        "r2Url": "media/sujets/S-16/S16-05-traversee-georgie-sud-mai-1916-frank.jpg",
        "code": "05 · Frank Worsley visa.",
        "fileName": "S16-05-traversee-georgie-sud-mai-1916-frank.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traversée vers la Géorgie du Sud (mai 1916) : Frank Worsley visant une éclaircie au sextant depuis le canot James Caird",
        "labelEn": "Traversée vers la Géorgie du Sud (mai 1916) : Frank Worsley visant une éclaircie au sextant depuis le canot James Caird"
      },
      {
        "driveId": "media/sujets/S-16/S16-06-vingt-huit-hommes-atteles-bricoles-toile.jpg",
        "r2Url": "media/sujets/S-16/S16-06-vingt-huit-hommes-atteles-bricoles-toile.jpg",
        "code": "06 · Vingt-huit hommes.",
        "fileName": "S16-06-vingt-huit-hommes-atteles-bricoles-toile.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les vingt-huit hommes attelés aux bricoles de toile tirant le canot en bois James Caird sur la banquise disloquée",
        "labelEn": "Les vingt-huit hommes attelés aux bricoles de toile tirant le canot en bois James Caird sur la banquise disloquée"
      },
      {
        "driveId": "media/sujets/S-16/S16-07-survie-banquise-ocean-camp-ragout-chaud.jpg",
        "r2Url": "media/sujets/S-16/S16-07-survie-banquise-ocean-camp-ragout-chaud.jpg",
        "code": "07 · Ragoût chaud",
        "fileName": "S16-07-survie-banquise-ocean-camp-ragout-chaud.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Survie sur la banquise à Ocean Camp : ragoût chaud de pemmican (Hoosh) et viande de phoque sur le poêle à graisse",
        "labelEn": "Survie sur la banquise à Ocean Camp : ragoût chaud de pemmican (Hoosh) et viande de phoque sur le poêle à graisse"
      },
      {
        "driveId": "media/sujets/S-16/S16-08-s16-naufrage-e-survie-banquise.jpg",
        "r2Url": "media/sujets/S-16/S16-08-s16-naufrage-e-survie-banquise.jpg",
        "code": "08 · S16-Le-Naufrage-De.",
        "fileName": "S16-08-s16-naufrage-e-survie-banquise.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S16-Le-Naufrage-De-L-E-F09-Survie-Banquise",
        "labelEn": "S16-Le-Naufrage-De-L-E-F09-Survie-Banquise"
      },
      {
        "driveId": "media/sujets/S-16/S16-09-s16-naufrage-e-survie-banquise.jpg",
        "r2Url": "media/sujets/S-16/S16-09-s16-naufrage-e-survie-banquise.jpg",
        "code": "09 · S16-Le-Naufrage-De.",
        "fileName": "S16-09-s16-naufrage-e-survie-banquise.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S16-Le-Naufrage-De-L-E-F10-Survie-Banquise",
        "labelEn": "S16-Le-Naufrage-De-L-E-F10-Survie-Banquise"
      },
      {
        "driveId": "media/sujets/S-16/S16-10-traversee-georgie-sud-mai-1916-frank.jpg",
        "r2Url": "media/sujets/S-16/S16-10-traversee-georgie-sud-mai-1916-frank.jpg",
        "code": "10 · Frank Worsley visa.",
        "fileName": "S16-10-traversee-georgie-sud-mai-1916-frank.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traversée vers la Géorgie du Sud (mai 1916) : Frank Worsley visant une éclaircie au sextant depuis le canot James Caird",
        "labelEn": "Traversée vers la Géorgie du Sud (mai 1916) : Frank Worsley visant une éclaircie au sextant depuis le canot James Caird"
      }
    ],
    "code": "S-16",
    "title": "Le naufrage de l'Endurance",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment les vingt-huit hommes d'Ernest Shackleton ont-ils survécu dix-sept mois sur la banquise antarctique après l'écrasement de leur navire sans perdre un seul membre d'équipage ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Antarctique et Atlantique Sud, 1914–1916",
    "approach": "En janvier dix-neuf cent quinze, le trois-mâts en chêne et pin Endurance est pris au piège des glaces dérivantes de la mer de Weddell, avant d'être broyé par la pression de la banquise dix mois plus tard.",
    "site": "Mer de Weddell et île de l'Éléphant, Antarctique",
    "mapPlan": "Géorgie du Sud → mer de Weddell → dérive de la banquise → traversée vers l'île de l'Éléphant",
    "howTo": "Campant sur la glace mouvante avec trois canots de sauvetage hissés sur traîneaux, l'équipage survit au froid polaire en brûlant de la graisse de phoque et navigue au sextant jusqu'à l'île déserte de l'Éléphant.",
    "lat": -68.5,
    "lon": -52.0,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-06/S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "r2Url": "media/sujets/S-06/S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "code": "01 · Entrée",
        "fileName": "S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'entrée de la caverne sous-marine traversant le rocher de Tévennec où la houle comprime l'air en grondements sourds",
        "labelEn": "L'entrée de la caverne sous-marine traversant le rocher de Tévennec où la houle comprime l'air en grondements sourds"
      },
      {
        "driveId": "media/sujets/S-06/S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "r2Url": "media/sujets/S-06/S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "code": "02 · Maçons bretons pro.",
        "fileName": "S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maçons bretons profitant de l'étale sur l'écueil de Tévennec pour sceller au fer les premières assises de granit (1872)",
        "labelEn": "Maçons bretons profitant de l'étale sur l'écueil de Tévennec pour sceller au fer les premières assises de granit (1872)"
      },
      {
        "driveId": "media/sujets/S-06/S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "r2Url": "media/sujets/S-06/S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "code": "03 · Chaloupe des Phares",
        "fileName": "S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chaloupe des Phares et Balises ravitaillant Tévennec au palan entre deux lames dans le raz de Sein (v. 1885)",
        "labelEn": "Chaloupe des Phares et Balises ravitaillant Tévennec au palan entre deux lames dans le raz de Sein (v. 1885)"
      },
      {
        "driveId": "media/sujets/S-06/S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "r2Url": "media/sujets/S-06/S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "code": "04 · ★ Lames atlantique.",
        "fileName": "S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tempête d'équinoxe sur le raz de Sein : lames atlantiques explosant en gerbes d'écume contre le pignon de Tévennec",
        "labelEn": "Tempête d'équinoxe sur le raz de Sein : lames atlantiques explosant en gerbes d'écume contre le pignon de Tévennec"
      },
      {
        "driveId": "media/sujets/S-06/S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "r2Url": "media/sujets/S-06/S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "code": "05 · Gardien de Tévennec",
        "fileName": "S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gardien de Tévennec polissant les prismes de cristal de l'optique de Fresnel et remontant le mouvement à poids (v. 1885)",
        "labelEn": "Gardien de Tévennec polissant les prismes de cristal de l'optique de Fresnel et remontant le mouvement à poids (v. 1885)"
      },
      {
        "driveId": "media/sujets/S-06/S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "r2Url": "media/sujets/S-06/S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "code": "06 · Poêle en fonte,",
        "fileName": "S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine exiguë de Tévennec pendant une tempête d'hiver : poêle en fonte, soupe au lard salé, biscuit de mer et eau de pluie",
        "labelEn": "Cuisine exiguë de Tévennec pendant une tempête d'hiver : poêle en fonte, soupe au lard salé, biscuit de mer et eau de pluie"
      },
      {
        "driveId": "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "r2Url": "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "code": "07 · Le gardien Quéméne.",
        "fileName": "S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La vie de famille sur l'écueil (v. 1895) : le gardien Quéméneur, son épouse en coiffe bretonne et leurs enfants par mer calme",
        "labelEn": "La vie de famille sur l'écueil (v. 1895) : le gardien Quéméneur, son épouse en coiffe bretonne et leurs enfants par mer calme"
      },
      {
        "driveId": "media/sujets/S-06/S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "r2Url": "media/sujets/S-06/S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "code": "08 · Veille solitaire",
        "fileName": "S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Veille solitaire au petit matin depuis la galerie de Tévennec face aux courants croisant vers l'île de Sein (v. 1890)",
        "labelEn": "Veille solitaire au petit matin depuis la galerie de Tévennec face aux courants croisant vers l'île de Sein (v. 1890)"
      },
      {
        "driveId": "media/sujets/S-06/S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "r2Url": "media/sujets/S-06/S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "code": "09 · Inspection annuelle",
        "fileName": "S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Inspection annuelle de l'ingénieur des Ponts et Chaussées vérifiant le registre de veille avec le gardien de Tévennec",
        "labelEn": "Inspection annuelle de l'ingénieur des Ponts et Chaussées vérifiant le registre de veille avec le gardien de Tévennec"
      },
      {
        "driveId": "media/sujets/S-06/S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "r2Url": "media/sujets/S-06/S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "code": "10 · Février 1910",
        "fileName": "S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Février 1910 à Tévennec : techniciens des Phares installant les cuves de gaz comprimé du premier feu permanent sans gardien",
        "labelEn": "Février 1910 à Tévennec : techniciens des Phares installant les cuves de gaz comprimé du premier feu permanent sans gardien"
      }
    ],
    "code": "S-06",
    "title": "Le phare de Tévennec",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment bâtir et habiter une maison-phare accrochée à un récif nu balayé par les courants les plus violents de Bretagne ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "France",
    "approach": "Allumé en dix-huit cent soixante-quinze au nord du redoutable raz de Sein, Tévennec se dresse sur un écueil sans arbre ni port où les tempêtes déferlent parfois par-dessus le toit.",
    "site": "Îlot de Tévennec, raz de Sein, Finistère, France",
    "mapPlan": "Mer d'Iroise → pointe du Raz → raz de Sein → îlot rocheux de Tévennec",
    "howTo": "Profitant de quelques heures d'étale, les maçons scellent au fer des blocs de granit dans la roche vive, tandis qu'une citerne recueille chaque goutte de pluie pour la survie du gardien.",
    "lat": 48.0717,
    "lon": -4.7981,
    "linkedPlaceId": "phare-tevennec",
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-57/S57-01-canal-superieur-specus-aqueduc-macons-li.jpg",
        "r2Url": "media/sujets/S-57/S57-01-canal-superieur-specus-aqueduc-macons-li.jpg",
        "code": "01 · Maçons lissant",
        "fileName": "S57-01-canal-superieur-specus-aqueduc-macons-li.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans le canal supérieur (specus) de l'aqueduc : maçons lissant le mortier hydraulique rose de tuileau et de graisse de porc",
        "labelEn": "Dans le canal supérieur (specus) de l'aqueduc : maçons lissant le mortier hydraulique rose de tuileau et de graisse de porc"
      },
      {
        "driveId": "media/sujets/S-57/S57-02-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "r2Url": "media/sujets/S-57/S57-02-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "code": "02 · Artisans et bâtiss.",
        "fileName": "S57-02-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-57/S57-03-pause-midi-tailleurs-pierre-pont-gard.jpg",
        "r2Url": "media/sujets/S-57/S57-03-pause-midi-tailleurs-pierre-pont-gard.jpg",
        "code": "03 · Pain d'épeautre, f.",
        "fileName": "S57-03-pause-midi-tailleurs-pierre-pont-gard.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pause de midi des tailleurs de pierre du Pont du Gard : pain d'épeautre, fromage de brebis, ail, olives et cruche de posca",
        "labelEn": "Pause de midi des tailleurs de pierre du Pont du Gard : pain d'épeautre, fromage de brebis, ail, olives et cruche de posca"
      },
      {
        "driveId": "media/sujets/S-57/S57-04-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "r2Url": "media/sujets/S-57/S57-04-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "code": "04 · Artisans et bâtiss.",
        "fileName": "S57-04-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-57/S57-05-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "r2Url": "media/sujets/S-57/S57-05-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "code": "05 · Artisans et bâtiss.",
        "fileName": "S57-05-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-57/S57-06-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "r2Url": "media/sujets/S-57/S57-06-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "code": "06 · Artisans et bâtiss.",
        "fileName": "S57-06-aqueducs-romains-artisans-batisseurs-uvr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Aqueducs romains : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-57/S57-07-arrivee-triomphale-nimes-castellum-divis.jpg",
        "r2Url": "media/sujets/S-57/S57-07-arrivee-triomphale-nimes-castellum-divis.jpg",
        "code": "07 · ★ Bassin rond",
        "fileName": "S57-07-arrivee-triomphale-nimes-castellum-divis.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'arrivée triomphale à Nîmes (Castellum Divisorium) : bassin rond en pierre distribuant l'eau vive par dix bouches de plomb",
        "labelEn": "L'arrivée triomphale à Nîmes (Castellum Divisorium) : bassin rond en pierre distribuant l'eau vive par dix bouches de plomb"
      },
      {
        "driveId": "media/sujets/S-57/S57-08-ingenieurs-arpenteurs-romains-reglant-pe.jpg",
        "r2Url": "media/sujets/S-57/S57-08-ingenieurs-arpenteurs-romains-reglant-pe.jpg",
        "code": "08 · Ingénieurs arpente.",
        "fileName": "S57-08-ingenieurs-arpenteurs-romains-reglant-pe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingénieurs arpenteurs romains réglant la pente millimétrique de l'aqueduc de Nîmes avec le grand niveau à eau (chorobate)",
        "labelEn": "Ingénieurs arpenteurs romains réglant la pente millimétrique de l'aqueduc de Nîmes avec le grand niveau à eau (chorobate)"
      },
      {
        "driveId": "media/sujets/S-57/S57-09-deux-siecles-usage-ouvriers-aquarii-desc.jpg",
        "r2Url": "media/sujets/S-57/S57-09-deux-siecles-usage-ouvriers-aquarii-desc.jpg",
        "code": "09 · Deux siècles d'usa.",
        "fileName": "S57-09-deux-siecles-usage-ouvriers-aquarii-desc.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Deux siècles d'usage : ouvriers aquarii descendant par un regard pour décroûter au ciseau le dépôt de tuf calcaire dans la galerie",
        "labelEn": "Deux siècles d'usage : ouvriers aquarii descendant par un regard pour décroûter au ciseau le dépôt de tuf calcaire dans la galerie"
      },
      {
        "driveId": "media/sujets/S-57/S57-10-quartier-nemausus-famille-gallo-romaine.jpg",
        "r2Url": "media/sujets/S-57/S57-10-quartier-nemausus-famille-gallo-romaine.jpg",
        "code": "10 · Famille gallo-roma.",
        "fileName": "S57-10-quartier-nemausus-famille-gallo-romaine.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans un quartier de Nemausus : famille gallo-romaine toutes générations remplissant ses cruches à une fontaine alimentée par l'aqueduc",
        "labelEn": "Dans un quartier de Nemausus : famille gallo-romaine toutes générations remplissant ses cruches à une fontaine alimentée par l'aqueduc"
      }
    ],
    "code": "S-57",
    "title": "Aqueducs romains",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les ingénieurs romains maintenaient-ils une pente de quelques centimètres par kilomètre sur cinquante kilomètres de collines pour alimenter Nîmes par simple gravité ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Nîmes, époque impériale romaine",
    "approach": "Au premier siècle de notre ère, l'aqueduc de Nîmes achemine chaque jour trente-cinq mille mètres cubes d'eau de source avec seulement douze mètres de dénivelé total d'un bout à l'autre du parcours.",
    "site": "Aqueduc de Nîmes et Pont du Gard, Occitanie, France",
    "mapPlan": "Source d'Uzès → gorges du Gardon → pont du Gard → castellum divisorium de Nîmes",
    "howTo": "Guidés par une longue règle à niveau d'eau appelée chorobate, les arpenteurs creusent des galeries souterraines enduites de mortier de tuileau étanche et franchissent le Gardon sur trois étages d'arches en pierre sèche.",
    "lat": 43.947,
    "lon": 4.535,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-59/S59-01-loge-tailleurs-pierre-pied-chartres-mait.jpg",
        "r2Url": "media/sujets/S-59/S59-01-loge-tailleurs-pierre-pied-chartres-mait.jpg",
        "code": "01 · Maître d'œuvre",
        "fileName": "S59-01-loge-tailleurs-pierre-pied-chartres-mait.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans la loge des tailleurs de pierre au pied de Chartres : maître d'œuvre au grand compas de fer, corde à treize nœuds et gabarits",
        "labelEn": "Dans la loge des tailleurs de pierre au pied de Chartres : maître d'œuvre au grand compas de fer, corde à treize nœuds et gabarits"
      },
      {
        "driveId": "media/sujets/S-59/S59-02-cintres-bois-37-metres-haut-macons.jpg",
        "r2Url": "media/sujets/S-59/S59-02-cintres-bois-37-metres-haut-macons.jpg",
        "code": "02 · Maçons posant",
        "fileName": "S59-02-cintres-bois-37-metres-haut-macons.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sous les cintres de bois à 37 mètres de haut : maçons posant la clef de voûte sculptée d'une croisée d'ogives à Chartres",
        "labelEn": "Sous les cintres de bois à 37 mètres de haut : maçons posant la clef de voûte sculptée d'une croisée d'ogives à Chartres"
      },
      {
        "driveId": "media/sujets/S-59/S59-03-atelier-maitres-verriers-chartres-v-1215.jpg",
        "r2Url": "media/sujets/S-59/S59-03-atelier-maitres-verriers-chartres-v-1215.jpg",
        "code": "03 · Coupe au fer",
        "fileName": "S59-03-atelier-maitres-verriers-chartres-v-1215.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier des maîtres verriers de Chartres (v. 1215) : coupe au fer chaud et sertissage au plomb du vitrail bleu de cobalt",
        "labelEn": "Atelier des maîtres verriers de Chartres (v. 1215) : coupe au fer chaud et sertissage au plomb du vitrail bleu de cobalt"
      },
      {
        "driveId": "media/sujets/S-59/S59-04-foret-charpente-dessus-voutes-charpentie.jpg",
        "r2Url": "media/sujets/S-59/S59-04-foret-charpente-dessus-voutes-charpentie.jpg",
        "code": "04 · Charpentiers assem.",
        "fileName": "S59-04-foret-charpente-dessus-voutes-charpentie.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "La Forêt de charpente au-dessus des voûtes : charpentiers assemblant à chevilles de bois les fermes en chêne vert",
        "labelEn": "La Forêt de charpente au-dessus des voûtes : charpentiers assemblant à chevilles de bois les fermes en chêne vert"
      },
      {
        "driveId": "media/sujets/S-59/S59-05-grande-nef-chartres-baignee-lumiere-bleu.jpg",
        "r2Url": "media/sujets/S-59/S59-05-grande-nef-chartres-baignee-lumiere-bleu.jpg",
        "code": "05 · ★ Familles et pèle.",
        "fileName": "S59-05-grande-nef-chartres-baignee-lumiere-bleu.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans la grande nef de Chartres baignée de lumière bleue et rubis : familles et pèlerins autour du grand labyrinthe dallé (v. 1225)",
        "labelEn": "Dans la grande nef de Chartres baignée de lumière bleue et rubis : familles et pèlerins autour du grand labyrinthe dallé (v. 1225)"
      },
      {
        "driveId": "media/sujets/S-59/S59-06-convoi-lourds-chariots-bufs-tirant-blocs.jpg",
        "r2Url": "media/sujets/S-59/S59-06-convoi-lourds-chariots-bufs-tirant-blocs.jpg",
        "code": "06 · Convoi de lourds",
        "fileName": "S59-06-convoi-lourds-chariots-bufs-tirant-blocs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Convoi de lourds chariots à bœufs tirant les blocs des carrières de Berchères-les-Pierres à travers les blés de Beauce vers Chartres",
        "labelEn": "Convoi de lourds chariots à bœufs tirant les blocs des carrières de Berchères-les-Pierres à travers les blés de Beauce vers Chartres"
      },
      {
        "driveId": "media/sujets/S-59/S59-07-pose-doubles-arcs-boutants-rayons-ajoure.jpg",
        "r2Url": "media/sujets/S-59/S59-07-pose-doubles-arcs-boutants-rayons-ajoure.jpg",
        "code": "07 · Pose des doubles",
        "fileName": "S59-07-pose-doubles-arcs-boutants-rayons-ajoure.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pose des doubles arcs-boutants à rayons ajourés enjambant le toit des bas-côtés pour contrebuter la haute nef de Chartres",
        "labelEn": "Pose des doubles arcs-boutants à rayons ajourés enjambant le toit des bas-côtés pour contrebuter la haute nef de Chartres"
      },
      {
        "driveId": "media/sujets/S-59/S59-08-sommet-murs-chartres-v-1210-deux.jpg",
        "r2Url": "media/sujets/S-59/S59-08-sommet-murs-chartres-v-1210-deux.jpg",
        "code": "08 · Deux ouvriers marc.",
        "fileName": "S59-08-sommet-murs-chartres-v-1210-deux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au sommet des murs de Chartres (v. 1210) : deux ouvriers marchant dans la grande roue d'écureuil en chêne pour hisser les claveaux",
        "labelEn": "Au sommet des murs de Chartres (v. 1210) : deux ouvriers marchant dans la grande roue d'écureuil en chêne pour hisser les claveaux"
      },
      {
        "driveId": "media/sujets/S-59/S59-09-repas-compagnons-parvis-chartres-pain-bi.jpg",
        "r2Url": "media/sujets/S-59/S59-09-repas-compagnons-parvis-chartres-pain-bi.jpg",
        "code": "09 · Pain bis",
        "fileName": "S59-09-repas-compagnons-parvis-chartres-pain-bi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas des compagnons sur le parvis de Chartres : pain bis de seigle et froment, potage de fèves et pois au lard, fromage et cidre",
        "labelEn": "Repas des compagnons sur le parvis de Chartres : pain bis de seigle et froment, potage de fèves et pois au lard, fromage et cidre"
      },
      {
        "driveId": "media/sujets/S-59/S59-10-financement-metiers-chartres-maitres-bou.jpg",
        "r2Url": "media/sujets/S-59/S59-10-financement-metiers-chartres-maitres-bou.jpg",
        "code": "10 · Maîtres boulangers",
        "fileName": "S59-10-financement-metiers-chartres-maitres-bou.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Financement par les métiers à Chartres : maîtres boulangers et drapiers présentant aux chanoines le carton de leur vitrail corporatif",
        "labelEn": "Financement par les métiers à Chartres : maîtres boulangers et drapiers présentant aux chanoines le carton de leur vitrail corporatif"
      }
    ],
    "code": "S-59",
    "title": "Cathédrales médiévales",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les bâtisseurs du treizième siècle ont-ils remplacé d'épais murs porteurs par d'immenses verrières colorées sous des voûtes de pierre hautes de trente-sept mètres à Chartres ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chartres, Moyen Âge central",
    "approach": "Après l'incendie de onze cent quatre-vingt-quatorze, maîtres d'œuvre, charpentiers et bourgeois de Chartres rebâtissent en trente ans une nef monumentale financée par les foires aux blés de Beauce et les métiers.",
    "site": "Cathédrale Notre-Dame de Chartres, Eure-et-Loir, France",
    "mapPlan": "Bassin parisien → plateau de Beauce → colline de Chartres",
    "howTo": "La croisée d'ogives concentre le poids de la voûte sur quatre piliers fins, tandis qu'à l'extérieur des arcs-boutants enjambent le vide pour reporter la poussée latérale vers de puissants contreforts.",
    "lat": 48.447,
    "lon": 1.487,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-62/S62-01-terrassiers-hollandais-dijkwerkers-renfo.jpg",
        "r2Url": "media/sujets/S-62/S62-01-terrassiers-hollandais-dijkwerkers-renfo.jpg",
        "code": "01 · Terrassiers hollan.",
        "fileName": "S62-01-terrassiers-hollandais-dijkwerkers-renfo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Terrassiers hollandais (dijkwerkers) renforçant la digue annulaire en argile compactée et matelas d'osier tressé (XVIIe s.)",
        "labelEn": "Terrassiers hollandais (dijkwerkers) renforçant la digue annulaire en argile compactée et matelas d'osier tressé (XVIIe s.)"
      },
      {
        "driveId": "media/sujets/S-62/S62-02-batterie-etagee-quatre-moulins-drainage.jpg",
        "r2Url": "media/sujets/S-62/S62-02-batterie-etagee-quatre-moulins-drainage.jpg",
        "code": "02 · ★ Batterie étagée",
        "fileName": "S62-02-batterie-etagee-quatre-moulins-drainage.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Batterie étagée de quatre moulins de drainage en chaume (molengang) relevant par paliers l'eau d'un lac hollandais (v. 1635)",
        "labelEn": "Batterie étagée de quatre moulins de drainage en chaume (molengang) relevant par paliers l'eau d'un lac hollandais (v. 1635)"
      },
      {
        "driveId": "media/sujets/S-62/S62-03-vue-aerienne-damier-geometrique-parcelle.jpg",
        "r2Url": "media/sujets/S-62/S62-03-vue-aerienne-damier-geometrique-parcelle.jpg",
        "code": "03 · Vue aérienne",
        "fileName": "S62-03-vue-aerienne-damier-geometrique-parcelle.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue aérienne du damier géométrique des parcelles et canaux du polder du Beemster (v. 1640)",
        "labelEn": "Vue aérienne du damier géométrique des parcelles et canaux du polder du Beemster (v. 1640)"
      },
      {
        "driveId": "media/sujets/S-62/S62-04-batterie-etagee-moulins-exhaure-molengan.jpg",
        "r2Url": "media/sujets/S-62/S62-04-batterie-etagee-moulins-exhaure-molengan.jpg",
        "code": "04 · Batterie étagée",
        "fileName": "S62-04-batterie-etagee-moulins-exhaure-molengan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Batterie étagée de moulins d'exhaure (molengang) asséchant le lac du Beemster (1612)",
        "labelEn": "Batterie étagée de moulins d'exhaure (molengang) asséchant le lac du Beemster (1612)"
      },
      {
        "driveId": "media/sujets/S-62/S62-05-meunier-hollandais-manuvrant-treuil-exte.jpg",
        "r2Url": "media/sujets/S-62/S62-05-meunier-hollandais-manuvrant-treuil-exte.jpg",
        "code": "05 · Meunier hollandais.",
        "fileName": "S62-05-meunier-hollandais-manuvrant-treuil-exte.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Meunier hollandais manœuvrant le treuil extérieur (kruiwiel) d'une calotte en chaume (XVIIe s.)",
        "labelEn": "Meunier hollandais manœuvrant le treuil extérieur (kruiwiel) d'une calotte en chaume (XVIIe s.)"
      },
      {
        "driveId": "media/sujets/S-62/S62-06-roue-aubes-chene-scheprad-engrenages-boi.jpg",
        "r2Url": "media/sujets/S-62/S62-06-roue-aubes-chene-scheprad-engrenages-boi.jpg",
        "code": "06 · Roue à aubes",
        "fileName": "S62-06-roue-aubes-chene-scheprad-engrenages-boi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Roue à aubes en chêne (scheprad) et engrenages de bois élevant l'eau d'un polder",
        "labelEn": "Roue à aubes en chêne (scheprad) et engrenages de bois élevant l'eau d'un polder"
      },
      {
        "driveId": "media/sujets/S-62/S62-07-ferme-beemster-chargement-meules-fromage.jpg",
        "r2Url": "media/sujets/S-62/S62-07-ferme-beemster-chargement-meules-fromage.jpg",
        "code": "07 · Ferme du Beemster",
        "fileName": "S62-07-ferme-beemster-chargement-meules-fromage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ferme du Beemster et chargement de meules de fromage sur une barque plate (XVIIe s.)",
        "labelEn": "Ferme du Beemster et chargement de meules de fromage sur une barque plate (XVIIe s.)"
      },
      {
        "driveId": "media/sujets/S-62/S62-08-digue-beemster-1612-ingenieur-leeghwater.jpg",
        "r2Url": "media/sujets/S-62/S62-08-digue-beemster-1612-ingenieur-leeghwater.jpg",
        "code": "08 · Sur la digue",
        "fileName": "S62-08-digue-beemster-1612-ingenieur-leeghwater.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur la digue du Beemster (1612) : l'ingénieur Leeghwater et les marchands investisseurs d'Amsterdam face aux ouvriers des fossés",
        "labelEn": "Sur la digue du Beemster (1612) : l'ingénieur Leeghwater et les marchands investisseurs d'Amsterdam face aux ouvriers des fossés"
      },
      {
        "driveId": "media/sujets/S-62/S62-09-meunier-hollandais-tournant-treuil-queue.jpg",
        "r2Url": "media/sujets/S-62/S62-09-meunier-hollandais-tournant-treuil-queue.jpg",
        "code": "09 · Meunier hollandais.",
        "fileName": "S62-09-meunier-hollandais-tournant-treuil-queue.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Meunier hollandais tournant le treuil à queue extérieur (kruiwiel) pour orienter la calotte du moulin face au vent tournant",
        "labelEn": "Meunier hollandais tournant le treuil à queue extérieur (kruiwiel) pour orienter la calotte du moulin face au vent tournant"
      },
      {
        "driveId": "media/sujets/S-62/S62-10-interieur-habite-moulin-polder-famille-m.jpg",
        "r2Url": "media/sujets/S-62/S62-10-interieur-habite-moulin-polder-famille-m.jpg",
        "code": "10 · La famille",
        "fileName": "S62-10-interieur-habite-moulin-polder-famille-m.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Intérieur habité d'un moulin de polder : la famille du meunier vivant sous les grands arbres de charpente qui tournent jour et nuit",
        "labelEn": "Intérieur habité d'un moulin de polder : la famille du meunier vivant sous les grands arbres de charpente qui tournent jour et nuit"
      },
      {
        "driveId": "media/sujets/S-62/S62-11-plancher-moulin-polder-v-1640-grande.jpg",
        "r2Url": "media/sujets/S-62/S62-11-plancher-moulin-polder-v-1640-grande.jpg",
        "code": "11 · La grande vis",
        "fileName": "S62-11-plancher-moulin-polder-v-1640-grande.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sous le plancher d'un moulin de polder (v. 1640) : la grande vis d'Archimède en chêne (vijzel) remontant des torrents d'eau",
        "labelEn": "Sous le plancher d'un moulin de polder (v. 1640) : la grande vis d'Archimède en chêne (vijzel) remontant des torrents d'eau"
      },
      {
        "driveId": "media/sujets/S-62/S62-12-code-visuel-moulins-waterschap-reglage-t.jpg",
        "r2Url": "media/sujets/S-62/S62-12-code-visuel-moulins-waterschap-reglage-t.jpg",
        "code": "12 · Réglage des toiles",
        "fileName": "S62-12-code-visuel-moulins-waterschap-reglage-t.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Code visuel des moulins du Waterschap : réglage des toiles de lin sur les ailes en bois pour signaler le pompage à toute la lignée",
        "labelEn": "Code visuel des moulins du Waterschap : réglage des toiles de lin sur les ailes en bois pour signaler le pompage à toute la lignée"
      },
      {
        "driveId": "media/sujets/S-62/S62-13-perspective-paysage-invente-beemster-xvi.jpg",
        "r2Url": "media/sujets/S-62/S62-13-perspective-paysage-invente-beemster-xvi.jpg",
        "code": "13 · Allées rectilignes.",
        "fileName": "S62-13-perspective-paysage-invente-beemster-xvi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Perspective du paysage inventé du Beemster au XVIIe siècle : allées rectilignes d'ormes, fossés drainants, vaches pie-noir et moulins",
        "labelEn": "Perspective du paysage inventé du Beemster au XVIIe siècle : allées rectilignes d'ormes, fossés drainants, vaches pie-noir et moulins"
      },
      {
        "driveId": "media/sujets/S-62/S62-14-navigation-canal-annulaire-sureleve-ring.jpg",
        "r2Url": "media/sujets/S-62/S62-14-navigation-canal-annulaire-sureleve-ring.jpg",
        "code": "14 · Barques plates cha.",
        "fileName": "S62-14-navigation-canal-annulaire-sureleve-ring.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Navigation sur le canal annulaire surélevé (ringvaart) : barques plates chargées de meules de fromage dominant les prés en contrebas",
        "labelEn": "Navigation sur le canal annulaire surélevé (ringvaart) : barques plates chargées de meules de fromage dominant les prés en contrebas"
      },
      {
        "driveId": "media/sujets/S-62/S62-15-table-paysanne-ferme-pyramide-stolpboerd.jpg",
        "r2Url": "media/sujets/S-62/S62-15-table-paysanne-ferme-pyramide-stolpboerd.jpg",
        "code": "15 · Meules de fromage",
        "fileName": "S62-15-table-paysanne-ferme-pyramide-stolpboerd.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Table paysanne dans une ferme-pyramide (stolpboerderij) du Beemster : meules de fromage jaune, beurre, hareng saur et pain de seigle",
        "labelEn": "Table paysanne dans une ferme-pyramide (stolpboerderij) du Beemster : meules de fromage jaune, beurre, hareng saur et pain de seigle"
      }
    ],
    "code": "S-62",
    "title": "Polders néerlandais",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les Néerlandais du dix-septième siècle ont-ils vidé des lacs entiers situés quatre mètres sous le niveau de la mer en utilisant uniquement la force du vent ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pays-Bas, époque moderne à contemporaine",
    "approach": "Au Siècle d'or, dans le Beemster et le Schermer en Hollande-Septentrionale, ingénieurs comme Jan Adriaanszoon Leeghwater transforment des mers intérieures menaçantes en damiers agricoles fertiles.",
    "site": "Beemster et polders du Zuiderzee, Hollande-Septentrionale, Pays-Bas",
    "mapPlan": "Mer du Nord → Zuiderzee → polder du Beemster quadrillé de canaux",
    "howTo": "Un seul moulin ne pouvant relever l'eau que d'un mètre cinquante, ils alignent des batteries de trois à quatre moulins successifs équipés de roues à aubes ou de vis d'Archimède en bois jusqu'au canal annulaire surélevé.",
    "lat": 52.549,
    "lon": 4.912,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-56/S56-01-halage-bloc-2-5-tonnes-rampe.jpg",
        "r2Url": "media/sujets/S-56/S56-01-halage-bloc-2-5-tonnes-rampe.jpg",
        "code": "01 · Versement d'eau de.",
        "fileName": "S56-01-halage-bloc-2-5-tonnes-rampe.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Halage d'un bloc de 2,5 tonnes sur la rampe de Gizeh : versement d'eau devant les patins du traîneau de bois pour diviser la friction par deux",
        "labelEn": "Halage d'un bloc de 2,5 tonnes sur la rampe de Gizeh : versement d'eau devant les patins du traîneau de bois pour diviser la friction par deux"
      },
      {
        "driveId": "media/sujets/S-56/S56-02-cite-batisseurs-heit-el-ghurab-gizeh.jpg",
        "r2Url": "media/sujets/S-56/S56-02-cite-batisseurs-heit-el-ghurab-gizeh.jpg",
        "code": "02 · Cuisson des lourds",
        "fileName": "S56-02-cite-batisseurs-heit-el-ghurab-gizeh.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans la cité des bâtisseurs (Heit el-Ghurab) à Gizeh : cuisson des lourds pains coniques en moules d'argile bedja, poisson, bœuf et bière",
        "labelEn": "Dans la cité des bâtisseurs (Heit el-Ghurab) à Gizeh : cuisson des lourds pains coniques en moules d'argile bedja, poisson, bœuf et bière"
      },
      {
        "driveId": "media/sujets/S-56/S56-03-direction-chantier-royal-vizir-maitre-tr.jpg",
        "r2Url": "media/sujets/S-56/S56-03-direction-chantier-royal-vizir-maitre-tr.jpg",
        "code": "03 · Le vizir",
        "fileName": "S56-03-direction-chantier-royal-vizir-maitre-tr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Direction du chantier royal : le vizir et maître des travaux Hémiounou consultant les scribes et chefs de phyles devant la pyramide",
        "labelEn": "Direction du chantier royal : le vizir et maître des travaux Hémiounou consultant les scribes et chefs de phyles devant la pyramide"
      },
      {
        "driveId": "media/sujets/S-56/S56-04-interieur-grande-galerie-encorbellement.jpg",
        "r2Url": "media/sujets/S-56/S56-04-interieur-grande-galerie-encorbellement.jpg",
        "code": "04 · Calage par leviers",
        "fileName": "S56-04-interieur-grande-galerie-encorbellement.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "À l'intérieur de la Grande Galerie en encorbellement : calage par leviers de bois et contrepoids au cœur de la pyramide de Khéops",
        "labelEn": "À l'intérieur de la Grande Galerie en encorbellement : calage par leviers de bois et contrepoids au cœur de la pyramide de Khéops"
      },
      {
        "driveId": "media/sujets/S-56/S56-05-grande-pyramide-achevee-2550-av-j.jpg",
        "r2Url": "media/sujets/S-56/S56-05-grande-pyramide-achevee-2550-av-j.jpg",
        "code": "05 · ★ Ses quatre faces",
        "fileName": "S56-05-grande-pyramide-achevee-2550-av-j.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La Grande Pyramide achevée vers 2550 av. J.-C. : ses quatre faces lisses en calcaire blanc de Tourah poli brillant au soleil d'Égypte",
        "labelEn": "La Grande Pyramide achevée vers 2550 av. J.-C. : ses quatre faces lisses en calcaire blanc de Tourah poli brillant au soleil d'Égypte"
      },
      {
        "driveId": "media/sujets/S-56/S56-06-port-royal-crue-pied-gizeh-v.jpg",
        "r2Url": "media/sujets/S-56/S56-06-port-royal-crue-pied-gizeh-v.jpg",
        "code": "06 · L'inspecteur Merer.",
        "fileName": "S56-06-port-royal-crue-pied-gizeh-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le port royal en crue au pied de Gizeh (v. 2560 av. J.-C.) : l'inspecteur Merer notant sur papyrus le déchargement du calcaire blanc de Tourah",
        "labelEn": "Le port royal en crue au pied de Gizeh (v. 2560 av. J.-C.) : l'inspecteur Merer notant sur papyrus le déchargement du calcaire blanc de Tourah"
      },
      {
        "driveId": "media/sujets/S-56/S56-07-ajustement-dixieme-millimetre-pierres-pa.jpg",
        "r2Url": "media/sujets/S-56/S56-07-ajustement-dixieme-millimetre-pierres-pa.jpg",
        "code": "07 · Ciseaux en cuivre",
        "fileName": "S56-07-ajustement-dixieme-millimetre-pierres-pa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ajustement au dixième de millimètre des pierres de parement : ciseaux en cuivre arsenical, percuteurs de dolérite et niveau en A",
        "labelEn": "Ajustement au dixième de millimètre des pierres de parement : ciseaux en cuivre arsenical, percuteurs de dolérite et niveau en A"
      },
      {
        "driveId": "media/sujets/S-56/S56-08-assouan-carriers-degageant-boules-doleri.jpg",
        "r2Url": "media/sujets/S-56/S56-08-assouan-carriers-degageant-boules-doleri.jpg",
        "code": "08 · À Assouan",
        "fileName": "S56-08-assouan-carriers-degageant-boules-doleri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À Assouan : carriers dégageant aux boules de dolérite les poutres monolithiques de granit rose de 50 tonnes pour la Chambre du Roi",
        "labelEn": "À Assouan : carriers dégageant aux boules de dolérite les poutres monolithiques de granit rose de 50 tonnes pour la Chambre du Roi"
      },
      {
        "driveId": "media/sujets/S-56/S56-09-quartier-artisans-permanents-gizeh-famil.jpg",
        "r2Url": "media/sujets/S-56/S56-09-quartier-artisans-permanents-gizeh-famil.jpg",
        "code": "09 · Familles, tisseran.",
        "fileName": "S56-09-quartier-artisans-permanents-gizeh-famil.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quartier des artisans permanents à Gizeh : familles, tisserandes de lin, bébé, enfants et rebouteux soignant la main d'un maçon",
        "labelEn": "Quartier des artisans permanents à Gizeh : familles, tisserandes de lin, bébé, enfants et rebouteux soignant la main d'un maçon"
      },
      {
        "driveId": "media/sujets/S-56/S56-10-precision-astronomique-geometrique-nivel.jpg",
        "r2Url": "media/sujets/S-56/S56-10-precision-astronomique-geometrique-nivel.jpg",
        "code": "10 · Nivellement du pla.",
        "fileName": "S56-10-precision-astronomique-geometrique-nivel.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Précision astronomique et géométrique : nivellement du plateau rocheux par rigoles d'eau et visée nocturne du Nord vrai",
        "labelEn": "Précision astronomique et géométrique : nivellement du plateau rocheux par rigoles d'eau et visée nocturne du Nord vrai"
      }
    ],
    "code": "S-56",
    "title": "Pyramides d’Égypte",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les bâtisseurs de l'Ancien Empire ont-ils acheminé et assemblé deux millions trois cent mille blocs de pierre à Gizeh il y a quatre mille cinq cents ans, sans roue ni fer ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Gizeh, Ancien Empire",
    "approach": "Vers deux mille cinq cent soixante avant notre ère, comme le révèle le journal sur papyrus de l'inspecteur Merer, la crue annuelle du Nil transforme la plaine en autoroute fluviale jusqu'aux bassins creusés au pied du plateau de Gizeh.",
    "site": "Nécropole de Gizeh, plateau du Caire, Égypte",
    "mapPlan": "Vallée du Nil → Tourah et Assouan (carrières) → port fluvial et plateau de Gizeh",
    "howTo": "Les blocs de calcaire fin de Tourah et de granit d'Assouan voyagent sur des barges en bois de cèdre cousu de cordes, puis glissent sur des traîneaux de bois tirés sur du limon et du sable humidifié pour réduire la friction.",
    "lat": 29.979,
    "lon": 31.134,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-63/S63-01-qanats-persans-transport-materiaux-voies.jpg",
        "r2Url": "media/sujets/S-63/S63-01-qanats-persans-transport-materiaux-voies.jpg",
        "code": "01 · Qanats persans",
        "fileName": "S63-01-qanats-persans-transport-materiaux-voies.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Les qanats persans : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-63/S63-02-qanats-persans-savoir-faire-technique-ou.jpg",
        "r2Url": "media/sujets/S-63/S63-02-qanats-persans-savoir-faire-technique-ou.jpg",
        "code": "02 · Qanats persans",
        "fileName": "S63-02-qanats-persans-savoir-faire-technique-ou.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les qanats persans : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-63/S63-03-qanats-persans-savoir-faire-technique-ou.jpg",
        "r2Url": "media/sujets/S-63/S63-03-qanats-persans-savoir-faire-technique-ou.jpg",
        "code": "03 · ★ Qanats persans",
        "fileName": "S63-03-qanats-persans-savoir-faire-technique-ou.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les qanats persans : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-63/S63-04-galerie-souterraine-qanat-persan-maitre.jpg",
        "r2Url": "media/sujets/S-63/S63-04-galerie-souterraine-qanat-persan-maitre.jpg",
        "code": "04 · Maître muqanni vér.",
        "fileName": "S63-04-galerie-souterraine-qanat-persan-maitre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans la galerie souterraine d'un qanat persan : maître muqanni vérifiant la pente et posant des anneaux ovales en terre cuite",
        "labelEn": "Dans la galerie souterraine d'un qanat persan : maître muqanni vérifiant la pente et posant des anneaux ovales en terre cuite"
      },
      {
        "driveId": "media/sujets/S-63/S63-05-climatisation-naturelle-yazd-eau-glacee.jpg",
        "r2Url": "media/sujets/S-63/S63-05-climatisation-naturelle-yazd-eau-glacee.jpg",
        "code": "05 · L'eau glacée",
        "fileName": "S63-05-climatisation-naturelle-yazd-eau-glacee.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Climatisation naturelle à Yazd : l'eau glacée du qanat traversant le bassin d'une cave voûtée (sardab) sous une tour à vent",
        "labelEn": "Climatisation naturelle à Yazd : l'eau glacée du qanat traversant le bassin d'une cave voûtée (sardab) sous une tour à vent"
      },
      {
        "driveId": "media/sujets/S-63/S63-06-bouche-qanat-mazhar-gardien-eau-mirab.jpg",
        "r2Url": "media/sujets/S-63/S63-06-bouche-qanat-mazhar-gardien-eau-mirab.jpg",
        "code": "06 · À la bouche",
        "fileName": "S63-06-bouche-qanat-mazhar-gardien-eau-mirab.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À la bouche du qanat (mazhar) : le gardien de l'eau (mirab) chronométrant les parts d'irrigation au bol percé en cuivre (fenjaan)",
        "labelEn": "À la bouche du qanat (mazhar) : le gardien de l'eau (mirab) chronométrant les parts d'irrigation au bol percé en cuivre (fenjaan)"
      },
      {
        "driveId": "media/sujets/S-63/S63-07-repas-familial-verger-irrigue-qanat-pain.jpg",
        "r2Url": "media/sujets/S-63/S63-07-repas-familial-verger-irrigue-qanat-pain.jpg",
        "code": "07 · Pain plat",
        "fileName": "S63-07-repas-familial-verger-irrigue-qanat-pain.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas familial dans un verger irrigué par le qanat : pain plat aux cailloux sangak, grenades, pistaches, herbes et fromage",
        "labelEn": "Repas familial dans un verger irrigué par le qanat : pain plat aux cailloux sangak, grenades, pistaches, herbes et fromage"
      },
      {
        "driveId": "media/sujets/S-63/S63-08-qanats-persans-vie-familiale-intergenera.jpg",
        "r2Url": "media/sujets/S-63/S63-08-qanats-persans-vie-familiale-intergenera.jpg",
        "code": "08 · Qanats persans",
        "fileName": "S63-08-qanats-persans-vie-familiale-intergenera.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les qanats persans : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-63/S63-09-qanats-persans-reconstitution-documentai.jpg",
        "r2Url": "media/sujets/S-63/S63-09-qanats-persans-reconstitution-documentai.jpg",
        "code": "09 · Qanats persans",
        "fileName": "S63-09-qanats-persans-reconstitution-documentai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les qanats persans : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-63/S63-10-qanats-persans-reconstitution-documentai.jpg",
        "r2Url": "media/sujets/S-63/S63-10-qanats-persans-reconstitution-documentai.jpg",
        "code": "10 · Qanats persans",
        "fileName": "S63-10-qanats-persans-reconstitution-documentai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les qanats persans : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les qanats persans : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-63",
    "title": "Qanats persans",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les puisatiers persans irriguaient-ils des cités entières en plein désert sans aucune pompe, grâce à des rivières souterraines longues de quarante kilomètres ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Plateau iranien, longue durée historique",
    "approach": "Depuis trois mille ans sur le plateau aride d'Iran, la chaleur évapore aussitôt l'eau en surface tandis que les nappes phréatiques dorment au pied des montagnes lointaines.",
    "site": "Qanat de Gonabad et région de Yazd, plateau iranien, Iran",
    "mapPlan": "Monts Zagros et plateau central iranien → vallée de Gonabad → canalisations souterraines",
    "howTo": "Les maîtres puisatiers muqannis creusent un puits mère en altitude, puis percent à la pioche une galerie en pente très douce aérée par des centaines de puits verticaux alignés dans le désert.",
    "lat": 34.352,
    "lon": 58.683,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-61/S61-01-coupe-vivante-chantier-routier-romain-qu.jpg",
        "r2Url": "media/sujets/S-61/S61-01-coupe-vivante-chantier-routier-romain-qu.jpg",
        "code": "01 · Les quatre couches",
        "fileName": "S61-01-coupe-vivante-chantier-routier-romain-qu.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe vivante d'un chantier routier romain : les quatre couches successives jusqu'aux dalles bombées en basalte polygonal",
        "labelEn": "Coupe vivante d'un chantier routier romain : les quatre couches successives jusqu'aux dalles bombées en basalte polygonal"
      },
      {
        "driveId": "media/sujets/S-61/S61-02-routes-romaines-savoir-faire-technique-o.jpg",
        "r2Url": "media/sujets/S-61/S61-02-routes-romaines-savoir-faire-technique-o.jpg",
        "code": "02 · Routes romaines",
        "fileName": "S61-02-routes-romaines-savoir-faire-technique-o.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les routes romaines : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Les routes romaines : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-61/S61-03-routes-romaines-artisans-batisseurs-uvre.jpg",
        "r2Url": "media/sujets/S-61/S61-03-routes-romaines-artisans-batisseurs-uvre.jpg",
        "code": "03 · Routes romaines",
        "fileName": "S61-03-routes-romaines-artisans-batisseurs-uvre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les routes romaines : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Les routes romaines : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-61/S61-04-ingenieurs-arpenteurs-romains-mensores-t.jpg",
        "r2Url": "media/sujets/S-61/S61-04-ingenieurs-arpenteurs-romains-mensores-t.jpg",
        "code": "04 · ★ Ingénieurs arpen.",
        "fileName": "S61-04-ingenieurs-arpenteurs-romains-mensores-t.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingénieurs arpenteurs romains (mensores) traçant une route parfaitement rectiligne à l'aide de la croix à fils à plomb (groma)",
        "labelEn": "Ingénieurs arpenteurs romains (mensores) traçant une route parfaitement rectiligne à l'aide de la croix à fils à plomb (groma)"
      },
      {
        "driveId": "media/sujets/S-61/S61-05-circulation-grande-voie-romaine-courrier.jpg",
        "r2Url": "media/sujets/S-61/S61-05-circulation-grande-voie-romaine-courrier.jpg",
        "code": "05 · Courrier rapide",
        "fileName": "S61-05-circulation-grande-voie-romaine-courrier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Circulation sur une grande voie romaine : courrier rapide du Cursus Publicus doublant un lourd chariot de blé à quatre roues",
        "labelEn": "Circulation sur une grande voie romaine : courrier rapide du Cursus Publicus doublant un lourd chariot de blé à quatre roues"
      },
      {
        "driveId": "media/sujets/S-61/S61-06-cour-relais-routier-imperial-mansio-char.jpg",
        "r2Url": "media/sujets/S-61/S61-06-cour-relais-routier-imperial-mansio-char.jpg",
        "code": "06 · Charrons réparant",
        "fileName": "S61-06-cour-relais-routier-imperial-mansio-char.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cour d'un relais routier impérial (mansio) : charrons réparant une roue cerclée de fer et changement des mules",
        "labelEn": "Cour d'un relais routier impérial (mansio) : charrons réparant une roue cerclée de fer et changement des mules"
      },
      {
        "driveId": "media/sujets/S-61/S61-07-halte-repas-auberge-route-romaine-caupon.jpg",
        "r2Url": "media/sujets/S-61/S61-07-halte-repas-auberge-route-romaine-caupon.jpg",
        "code": "07 · Pain chaud, ragoût",
        "fileName": "S61-07-halte-repas-auberge-route-romaine-caupon.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Halte repas dans une auberge de route romaine (caupona) : pain chaud, ragoût de fèves au lard, fromage de brebis et vin coupé",
        "labelEn": "Halte repas dans une auberge de route romaine (caupona) : pain chaud, ragoût de fèves au lard, fromage de brebis et vin coupé"
      },
      {
        "driveId": "media/sujets/S-61/S61-08-routes-romaines-vie-familiale-intergener.jpg",
        "r2Url": "media/sujets/S-61/S61-08-routes-romaines-vie-familiale-intergener.jpg",
        "code": "08 · Routes romaines",
        "fileName": "S61-08-routes-romaines-vie-familiale-intergener.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-61/S61-09-routes-romaines-vie-familiale-intergener.jpg",
        "r2Url": "media/sujets/S-61/S61-09-routes-romaines-vie-familiale-intergener.jpg",
        "code": "09 · Routes romaines",
        "fileName": "S61-09-routes-romaines-vie-familiale-intergener.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-61/S61-10-routes-romaines-vie-familiale-intergener.jpg",
        "r2Url": "media/sujets/S-61/S61-10-routes-romaines-vie-familiale-intergener.jpg",
        "code": "10 · Routes romaines",
        "fileName": "S61-10-routes-romaines-vie-familiale-intergener.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Les routes romaines : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      }
    ],
    "code": "S-61",
    "title": "Routes romaines",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les ingénieurs romains construisaient-ils des chaussées capables de supporter les saisons, le gel et les lourds charrois pendant plus de deux mille ans ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Italie et monde romain, République et Empire",
    "approach": "Dès le quatrième siècle avant notre ère avec la Via Appia, Rome tisse un réseau de quatre-vingt mille kilomètres de grandes voies pavées reliant provinces, ports et garnisons.",
    "site": "Via Appia, de Rome à Brindisi, Italie",
    "mapPlan": "Péninsule italienne → plaine du Latium → marais Pontins → voie Appienne vers Brindisi",
    "howTo": "Visant droit à la groma, les légions creusent une tranchée drainante remplie de quatre couches compactées de pierres plates, de graviers liés à la chaux et de dalles bombées qui chassent la pluie vers les fossés.",
    "lat": 41.842,
    "lon": 12.532,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-60/S60-01-savoir-faire-lithique-rapa-nui-affutage.jpg",
        "r2Url": "media/sujets/S-60/S60-01-savoir-faire-lithique-rapa-nui-affutage.jpg",
        "code": "01 · Affûtage des hermi.",
        "fileName": "S60-01-savoir-faire-lithique-rapa-nui-affutage.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Savoir-faire lithique de Rapa Nui : affûtage des herminettes et pics en basalte toki, éclats d'obsidienne et tressage d'écorce hau",
        "labelEn": "Savoir-faire lithique de Rapa Nui : affûtage des herminettes et pics en basalte toki, éclats d'obsidienne et tressage d'écorce hau"
      },
      {
        "driveId": "media/sujets/S-60/S60-02-cratere-rano-raraku-v-1400-sculpteurs.jpg",
        "r2Url": "media/sujets/S-60/S60-02-cratere-rano-raraku-v-1400-sculpteurs.jpg",
        "code": "02 · Sculpteurs polynés.",
        "fileName": "S60-02-cratere-rano-raraku-v-1400-sculpteurs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans le cratère de Rano Raraku (v. 1400) : sculpteurs polynésiens dégageant un moai couché dans le tuf avec des pics en basalte toki",
        "labelEn": "Dans le cratère de Rano Raraku (v. 1400) : sculpteurs polynésiens dégageant un moai couché dans le tuf avec des pics en basalte toki"
      },
      {
        "driveId": "media/sujets/S-60/S60-03-erection-finale-plateforme-ahu-rampe-pie.jpg",
        "r2Url": "media/sujets/S-60/S60-03-erection-finale-plateforme-ahu-rampe-pie.jpg",
        "code": "03 · Rampe de pierres,",
        "fileName": "S60-03-erection-finale-plateforme-ahu-rampe-pie.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Érection finale sur la plateforme Ahu : rampe de pierres, chapeau de scorie rouge (pukao) et pose des yeux de corail blanc",
        "labelEn": "Érection finale sur la plateforme Ahu : rampe de pierres, chapeau de scorie rouge (pukao) et pose des yeux de corail blanc"
      },
      {
        "driveId": "media/sujets/S-60/S60-04-rassemblement-clanique-devant-quinze-moa.jpg",
        "r2Url": "media/sujets/S-60/S60-04-rassemblement-clanique-devant-quinze-moa.jpg",
        "code": "04 · ★ L'Ariki Mau,",
        "fileName": "S60-04-rassemblement-clanique-devant-quinze-moa.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rassemblement clanique devant les quinze moai dressés d'Ahu Tongariki : l'Ariki Mau, les maîtres sculpteurs et le peuple",
        "labelEn": "Rassemblement clanique devant les quinze moai dressés d'Ahu Tongariki : l'Ariki Mau, les maîtres sculpteurs et le peuple"
      },
      {
        "driveId": "media/sujets/S-60/S60-05-pecheurs-rapa-nui-revenant-pirogue-balan.jpg",
        "r2Url": "media/sujets/S-60/S60-05-pecheurs-rapa-nui-revenant-pirogue-balan.jpg",
        "code": "05 · Pêcheurs de Rapa",
        "fileName": "S60-05-pecheurs-rapa-nui-revenant-pirogue-balan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pêcheurs de Rapa Nui revenant en pirogue à balancier cousue de cordes végétales avec des thons et hameçons en pierre et os",
        "labelEn": "Pêcheurs de Rapa Nui revenant en pirogue à balancier cousue de cordes végétales avec des thons et hameçons en pierre et os"
      },
      {
        "driveId": "media/sujets/S-60/S60-06-depuis-petit-volcan-puna-pau-freinage.jpg",
        "r2Url": "media/sujets/S-60/S60-06-depuis-petit-volcan-puna-pau-freinage.jpg",
        "code": "06 · Freinage et roulage",
        "fileName": "S60-06-depuis-petit-volcan-puna-pau-freinage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Depuis le petit volcan Puna Pau : freinage et roulage contrôlé d'un cylindre de scorie rouge (pukao) par encolure de cordes",
        "labelEn": "Depuis le petit volcan Puna Pau : freinage et roulage contrôlé d'un cylindre de scorie rouge (pukao) par encolure de cordes"
      },
      {
        "driveId": "media/sujets/S-60/S60-07-moai-qui-marche-neke-neke-trois.jpg",
        "r2Url": "media/sujets/S-60/S60-07-moai-qui-marche-neke-neke-trois.jpg",
        "code": "07 · Moai qui marche",
        "fileName": "S60-07-moai-qui-marche-neke-neke-trois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le moai qui marche (neke-neke) : trois équipes de cordes en fibre d'hibiscus balançant la statue debout sur sa base arrondie",
        "labelEn": "Le moai qui marche (neke-neke) : trois équipes de cordes en fibre d'hibiscus balançant la statue debout sur sa base arrondie"
      },
      {
        "driveId": "media/sujets/S-60/S60-08-ingenierie-agricole-face-vent-marin-jard.jpg",
        "r2Url": "media/sujets/S-60/S60-08-ingenierie-agricole-face-vent-marin-jard.jpg",
        "code": "08 · Jardins entourés",
        "fileName": "S60-08-ingenierie-agricole-face-vent-marin-jard.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingénierie agricole face au vent marin : jardins entourés de murets circulaires (manavai) et paillage de pierres volcaniques",
        "labelEn": "Ingénierie agricole face au vent marin : jardins entourés de murets circulaires (manavai) et paillage de pierres volcaniques"
      },
      {
        "driveId": "media/sujets/S-60/S60-09-ouverture-four-polynesien-pierres-chaude.jpg",
        "r2Url": "media/sujets/S-60/S60-09-ouverture-four-polynesien-pierres-chaude.jpg",
        "code": "09 · Patates douces, ta.",
        "fileName": "S60-09-ouverture-four-polynesien-pierres-chaude.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ouverture du four polynésien en pierres chaudes (umu pae) : patates douces, taro, bananes plantains et poisson grillé en feuilles",
        "labelEn": "Ouverture du four polynésien en pierres chaudes (umu pae) : patates douces, taro, bananes plantains et poisson grillé en feuilles"
      },
      {
        "driveId": "media/sujets/S-60/S60-10-devant-maison-bateau-chaume-hare-paenga.jpg",
        "r2Url": "media/sujets/S-60/S60-10-devant-maison-bateau-chaume-hare-paenga.jpg",
        "code": "10 · Aîné racontant",
        "fileName": "S60-10-devant-maison-bateau-chaume-hare-paenga.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Devant une maison-bateau en chaume (hare paenga) : aîné racontant avec une figure de ficelle kai-kai, mère, bébé et enfants",
        "labelEn": "Devant une maison-bateau en chaume (hare paenga) : aîné racontant avec une figure de ficelle kai-kai, mère, bébé et enfants"
      }
    ],
    "code": "S-60",
    "title": "Statues de Rapa Nui",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les sculpteurs polynésiens de Rapa Nui ont-ils déplacé près de neuf cents statues monolithiques de quarante tonnes sans roue, sans grue ni métal ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Rapa Nui, période précoloniale",
    "approach": "Entre le treizième et le seizième siècle sur l'île volcanique la plus isolée du Pacifique, les clans sculptent dans le tuf du cratère Rano Raraku les visages protecteurs de leurs ancêtres, les moai.",
    "site": "Rano Raraku et ahu d'Anakena, île de Pâques (Rapa Nui), Chili",
    "mapPlan": "Pacifique Sud oriental → cratère du volcan Rano Raraku → plateformes cérémonielles (ahu) côtières",
    "howTo": "Armés de pics en basalte dur toki, ils taillent la base légèrement arrondie vers l'avant pour faire marcher la statue debout en la balançant de gauche à droite avec trois équipes de cordes.",
    "lat": -27.125,
    "lon": -109.277,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-58/S58-01-chantier-terrasse-inca-anden-vallee-sacr.jpg",
        "r2Url": "media/sujets/S-58/S58-01-chantier-terrasse-inca-anden-vallee-sacr.jpg",
        "code": "01 · Mur thermique",
        "fileName": "S58-01-chantier-terrasse-inca-anden-vallee-sacr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'une terrasse inca (andén) dans la Vallée Sacrée : mur thermique en pierre sèche, drain de galets et apport d'humus",
        "labelEn": "Chantier d'une terrasse inca (andén) dans la Vallée Sacrée : mur thermique en pierre sèche, drain de galets et apport d'humus"
      },
      {
        "driveId": "media/sujets/S-58/S58-02-labour-communautaire-ayllu-haute-terrass.jpg",
        "r2Url": "media/sujets/S-58/S58-02-labour-communautaire-ayllu-haute-terrass.jpg",
        "code": "02 · ★ Hommes actionnant",
        "fileName": "S58-02-labour-communautaire-ayllu-haute-terrass.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Labour communautaire (ayllu) sur une haute terrasse inca : hommes actionnant en ligne la bêche à pied chakitaklla et femmes retournant les mottes",
        "labelEn": "Labour communautaire (ayllu) sur une haute terrasse inca : hommes actionnant en ligne la bêche à pied chakitaklla et femmes retournant les mottes"
      },
      {
        "driveId": "media/sujets/S-58/S58-03-recolte-familiale-terrasses-hautes-grand.jpg",
        "r2Url": "media/sujets/S-58/S58-03-recolte-familiale-terrasses-hautes-grand.jpg",
        "code": "03 · Grand-mère triant",
        "fileName": "S58-03-recolte-familiale-terrasses-hautes-grand.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Récolte familiale sur les terrasses hautes : grand-mère triant les pommes de terre violettes, jaunes et rouges, mère avec bébé en awayo",
        "labelEn": "Récolte familiale sur les terrasses hautes : grand-mère triant les pommes de terre violettes, jaunes et rouges, mère avec bébé en awayo"
      },
      {
        "driveId": "media/sujets/S-58/S58-04-devant-greniers-ventiles-etat-qullqas-co.jpg",
        "r2Url": "media/sujets/S-58/S58-04-devant-greniers-ventiles-etat-qullqas-co.jpg",
        "code": "04 · Le comptable impér.",
        "fileName": "S58-04-devant-greniers-ventiles-etat-qullqas-co.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Devant les greniers ventilés d'État (qullqas) : le comptable impérial au khipu enregistrant les récoltes des familles paysannes",
        "labelEn": "Devant les greniers ventilés d'État (qullqas) : le comptable impérial au khipu enregistrant les récoltes des familles paysannes"
      },
      {
        "driveId": "media/sujets/S-58/S58-05-terrasses-salines-maras-vallee-sacree-re.jpg",
        "r2Url": "media/sujets/S-58/S58-05-terrasses-salines-maras-vallee-sacree-re.jpg",
        "code": "05 · Récolte des crista.",
        "fileName": "S58-05-terrasses-salines-maras-vallee-sacree-re.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les terrasses salines de Maras dans la Vallée Sacrée : récolte des cristaux de sel rose alimentés par une source chaude souterraine",
        "labelEn": "Les terrasses salines de Maras dans la Vallée Sacrée : récolte des cristaux de sel rose alimentés par une source chaude souterraine"
      },
      {
        "driveId": "media/sujets/S-58/S58-06-laboratoire-agronomique-circulaire-moray.jpg",
        "r2Url": "media/sujets/S-58/S58-06-laboratoire-agronomique-circulaire-moray.jpg",
        "code": "06 · Agronomes incas ob.",
        "fileName": "S58-06-laboratoire-agronomique-circulaire-moray.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Laboratoire agronomique circulaire de Moray (XVe s.) : agronomes incas observant la floraison étagée sur quinze degrés d'écart",
        "labelEn": "Laboratoire agronomique circulaire de Moray (XVe s.) : agronomes incas observant la floraison étagée sur quinze degrés d'écart"
      },
      {
        "driveId": "media/sujets/S-58/S58-07-hydraulique-precision-inca-rigole-andesi.jpg",
        "r2Url": "media/sujets/S-58/S58-07-hydraulique-precision-inca-rigole-andesi.jpg",
        "code": "07 · Rigole en andésite",
        "fileName": "S58-07-hydraulique-precision-inca-rigole-andesi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hydraulique de précision inca : rigole en andésite ajustée ralentissant l'eau des glaciers d'étage en étage sans éroder la terre",
        "labelEn": "Hydraulique de précision inca : rigole en andésite ajustée ralentissant l'eau des glaciers d'étage en étage sans éroder la terre"
      },
      {
        "driveId": "media/sujets/S-58/S58-08-caravane-lamas-bates-sacs-laine-tissee.jpg",
        "r2Url": "media/sujets/S-58/S58-08-caravane-lamas-bates-sacs-laine-tissee.jpg",
        "code": "08 · Caravane de lamas",
        "fileName": "S58-08-caravane-lamas-bates-sacs-laine-tissee.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caravane de lamas bâtés de sacs en laine tissée gravissant un sentier dallé entre les terrasses vers les greniers qullqa",
        "labelEn": "Caravane de lamas bâtés de sacs en laine tissée gravissant un sentier dallé entre les terrasses vers les greniers qullqa"
      },
      {
        "driveId": "media/sujets/S-58/S58-09-subsistance-genie-alimentaire-andin-sech.jpg",
        "r2Url": "media/sujets/S-58/S58-09-subsistance-genie-alimentaire-andin-sech.jpg",
        "code": "09 · Séchage",
        "fileName": "S58-09-subsistance-genie-alimentaire-andin-sech.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Subsistance et génie alimentaire andin : séchage par le gel des pommes de terre chuño, ragoût de quinoa et maïs grillé cancha",
        "labelEn": "Subsistance et génie alimentaire andin : séchage par le gel des pommes de terre chuño, ragoût de quinoa et maïs grillé cancha"
      },
      {
        "driveId": "media/sujets/S-58/S58-10-crepuscule-glacial-andes-epais-murs-pier.jpg",
        "r2Url": "media/sujets/S-58/S58-10-crepuscule-glacial-andes-epais-murs-pier.jpg",
        "code": "10 · Les épais murs",
        "fileName": "S58-10-crepuscule-glacial-andes-epais-murs-pier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au crépuscule glacial dans les Andes : les épais murs de pierre restituant la chaleur solaire du jour aux cultures des terrasses",
        "labelEn": "Au crépuscule glacial dans les Andes : les épais murs de pierre restituant la chaleur solaire du jour aux cultures des terrasses"
      }
    ],
    "code": "S-58",
    "title": "Terrasses agricoles incas",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les agronomes incas transformaient-ils des versants andins glacés la nuit en microclimats fertiles protégés du gel et des glissements de terrain ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Andes péruviennes, époque inca et aménagements antérieurs selon le site",
    "approach": "Au quinzième siècle dans la Vallée Sacrée des Andes, à plus de trois mille mètres d'altitude, les pentes abruptes et les gelées nocturnes menacent chaque récolte.",
    "site": "Pisac et Moray, Vallée sacrée des Incas, région de Cusco, Pérou",
    "mapPlan": "Cordillère des Andes → fleuve Urubamba → terrasses étagées de Pisac et amphithéâtre de Moray",
    "howTo": "Derrière des murs en pierre sèche qui emmagasinent la chaleur du soleil le jour, les bâtisseurs superposent gros galets drainants, graviers sableux et terre noire apportée du fond des vallées.",
    "lat": -13.33,
    "lon": -72.196,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-18/S18-01-printemps-1901-falaises-anticythere-remo.jpg",
        "r2Url": "media/sujets/S-18/S18-01-printemps-1901-falaises-anticythere-remo.jpg",
        "code": "01 · ★ Remontée",
        "fileName": "S18-01-printemps-1901-falaises-anticythere-remo.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Printemps 1901 sous les falaises d'Anticythère : remontée sur le pont du caïque des fragments de bronze vert-de-gris et statues",
        "labelEn": "Printemps 1901 sous les falaises d'Anticythère : remontée sur le pont du caïque des fragments de bronze vert-de-gris et statues"
      },
      {
        "driveId": "media/sujets/S-18/S18-02-gravure-burin-fin-cadrans-arriere-spiral.jpg",
        "r2Url": "media/sujets/S-18/S18-02-gravure-burin-fin-cadrans-arriere-spiral.jpg",
        "code": "02 · Cycle d'éclipses",
        "fileName": "S18-02-gravure-burin-fin-cadrans-arriere-spiral.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gravure au burin fin des cadrans arrière en spirale : cycle d'éclipses de Saros et petit cadran des Jeux olympiques et pythiques",
        "labelEn": "Gravure au burin fin des cadrans arrière en spirale : cycle d'éclipses de Saros et petit cadran des Jeux olympiques et pythiques"
      },
      {
        "driveId": "media/sujets/S-18/S18-03-atelier-astronomique-rhodes-v-100-av.jpg",
        "r2Url": "media/sujets/S-18/S18-03-atelier-astronomique-rhodes-v-100-av.jpg",
        "code": "03 · Mécanicien grec ta.",
        "fileName": "S18-03-atelier-astronomique-rhodes-v-100-av.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier astronomique de Rhodes (v. 100 av. J.-C.) : mécanicien grec taillant à la lime les dents triangulaires d'une roue de bronze",
        "labelEn": "Atelier astronomique de Rhodes (v. 100 av. J.-C.) : mécanicien grec taillant à la lime les dents triangulaires d'une roue de bronze"
      },
      {
        "driveId": "media/sujets/S-18/S18-04-repas-midi-entre-artisans-bronziers-mari.jpg",
        "r2Url": "media/sujets/S-18/S18-04-repas-midi-entre-artisans-bronziers-mari.jpg",
        "code": "04 · Pain d'orge, poulpe",
        "fileName": "S18-04-repas-midi-entre-artisans-bronziers-mari.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas de midi entre artisans bronziers et marins à Rhodes : pain d'orge, poulpe grillé, fèves, fromage de chèvre, figues et olives",
        "labelEn": "Repas de midi entre artisans bronziers et marins à Rhodes : pain d'orge, poulpe grillé, fèves, fromage de chèvre, figues et olives"
      },
      {
        "driveId": "media/sujets/S-18/S18-05-cur-mecanisme-anticythere-montage-genial.jpg",
        "r2Url": "media/sujets/S-18/S18-05-cur-mecanisme-anticythere-montage-genial.jpg",
        "code": "05 · Montage du génial",
        "fileName": "S18-05-cur-mecanisme-anticythere-montage-genial.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Au cœur du mécanisme d'Anticythère : montage du génial engrenage excentrique à goupille et fente reproduisant l'orbite elliptique de la Lune",
        "labelEn": "Au cœur du mécanisme d'Anticythère : montage du génial engrenage excentrique à goupille et fente reproduisant l'orbite elliptique de la Lune"
      },
      {
        "driveId": "media/sujets/S-18/S18-06-ecole-astronomique-posidonios-rhodes-dem.jpg",
        "r2Url": "media/sujets/S-18/S18-06-ecole-astronomique-posidonios-rhodes-dem.jpg",
        "code": "06 · Démonstration",
        "fileName": "S18-06-ecole-astronomique-posidonios-rhodes-dem.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À l'école astronomique de Posidonios à Rhodes : démonstration de la petite sphère lunaire mi-argent mi-noire devant érudits et armateurs",
        "labelEn": "À l'école astronomique de Posidonios à Rhodes : démonstration de la petite sphère lunaire mi-argent mi-noire devant érudits et armateurs"
      },
      {
        "driveId": "media/sujets/S-18/S18-07-65-av-j-c-chargement-coffret.jpg",
        "r2Url": "media/sujets/S-18/S18-07-65-av-j-c-chargement-coffret.jpg",
        "code": "07 · Vers 65 av.",
        "fileName": "S18-07-65-av-j-c-chargement-coffret.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vers 65 av. J.-C. : chargement du coffret scientifique aux côtés de statues de bronze et d'amphores sur le grand navire marchand d'Anticythère",
        "labelEn": "Vers 65 av. J.-C. : chargement du coffret scientifique aux côtés de statues de bronze et d'amphores sur le grand navire marchand d'Anticythère"
      },
      {
        "driveId": "media/sujets/S-18/S18-08-ile-symi-1900-familles-toutes-generation.jpg",
        "r2Url": "media/sujets/S-18/S18-08-ile-symi-1900-familles-toutes-generation.jpg",
        "code": "08 · Île de Symi",
        "fileName": "S18-08-ile-symi-1900-familles-toutes-generation.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Île de Symi en 1900 : familles toutes générations saluant le départ des caïques de plongeurs d'éponges du capitaine Kontos",
        "labelEn": "Île de Symi en 1900 : familles toutes générations saluant le départ des caïques de plongeurs d'éponges du capitaine Kontos"
      },
      {
        "driveId": "media/sujets/S-18/S18-09-17-mai-1902-musee-national-athenes.jpg",
        "r2Url": "media/sujets/S-18/S18-09-17-mai-1902-musee-national-athenes.jpg",
        "code": "09 · L'archéologue Vale.",
        "fileName": "S18-09-17-mai-1902-musee-national-athenes.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "17 mai 1902 au Musée national d'Athènes : l'archéologue Valerios Stais repérant la roue dentée et les inscriptions dans le bloc fendu",
        "labelEn": "17 mai 1902 au Musée national d'Athènes : l'archéologue Valerios Stais repérant la roue dentée et les inscriptions dans le bloc fendu"
      },
      {
        "driveId": "media/sujets/S-18/S18-10-fragment-authentique-apres-deux-millenai.jpg",
        "r2Url": "media/sujets/S-18/S18-10-fragment-authentique-apres-deux-millenai.jpg",
        "code": "10 · La grande roue",
        "fileName": "S18-10-fragment-authentique-apres-deux-millenai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le Fragment A authentique après deux millénaires sous la mer : la grande roue à quatre rayons en bronze patiné vert émeraude",
        "labelEn": "Le Fragment A authentique après deux millénaires sous la mer : la grande roue à quatre rayons en bronze patiné vert émeraude"
      }
    ],
    "code": "S-18",
    "title": "Le mécanisme d'Anticythère",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment un coffret de la taille d'une boîte à chaussures fabriqué en Grèce il y a deux mille cent ans calculait-il les éclipses et le mouvement des planètes ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Mer Égée / Rhodes, IIe–Ier siècle av. n. è.",
    "approach": "Vers cent avant notre ère, dans les ateliers astronomiques de Rhodes ou Syracuse héritiers d'Archimède, des horlogers grecs assemblent un calculateur analogique avant que son navire ne sombre près d'Anticythère.",
    "site": "Épave d'Anticythère, sud du Péloponnèse, Grèce",
    "mapPlan": "Mer Égée méridionale → détroit entre Cythère et la Crète → îlot d'Anticythère",
    "howTo": "En tournant une simple manivelle latérale, plus de trente roues dentées triangulaires limées à la main dans du bronze entraînent un train épicycloïdal qui reproduit même l'orbite elliptique de la Lune.",
    "lat": 35.883,
    "lon": 23.308,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-07/S07-01-centralia-savoir-faire-technique-outilla.jpg",
        "r2Url": "media/sujets/S-07/S07-01-centralia-savoir-faire-technique-outilla.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S07-01-centralia-savoir-faire-technique-outilla.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centralia : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Centralia : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-07/S07-02-rues-centralia-annees-1950-mineurs-anthr.jpg",
        "r2Url": "media/sujets/S-07/S07-02-rues-centralia-annees-1950-mineurs-anthr.jpg",
        "code": "02 · ★ Sous les rues",
        "fileName": "S07-02-rues-centralia-annees-1950-mineurs-anthr.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sous les rues de Centralia (années 1950) : mineurs d'anthracite étayant une galerie inclinée de la veine Buck Mountain",
        "labelEn": "Sous les rues de Centralia (années 1950) : mineurs d'anthracite étayant une galerie inclinée de la veine Buck Mountain"
      },
      {
        "driveId": "media/sujets/S-07/S07-03-centralia-implantation-geographique-reli.jpg",
        "r2Url": "media/sujets/S-07/S07-03-centralia-implantation-geographique-reli.jpg",
        "code": "03 · Implantation géogr.",
        "fileName": "S07-03-centralia-implantation-geographique-reli.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centralia : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Centralia : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-07/S07-04-mai-1962-lisiere-centralia-fumee-s.jpg",
        "r2Url": "media/sujets/S-07/S07-04-mai-1962-lisiere-centralia-fumee-s.jpg",
        "code": "04 · La fumée s'infiltr.",
        "fileName": "S07-04-mai-1962-lisiere-centralia-fumee-s.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mai 1962 à la lisière de Centralia : la fumée s'infiltrant depuis l'ancienne fosse à ciel ouvert dans l'affleurement de charbon",
        "labelEn": "Mai 1962 à la lisière de Centralia : la fumée s'infiltrant depuis l'ancienne fosse à ciel ouvert dans l'affleurement de charbon"
      },
      {
        "driveId": "media/sujets/S-07/S07-05-hiver-1979-centralia-ingenieurs-mines-me.jpg",
        "r2Url": "media/sujets/S-07/S07-05-hiver-1979-centralia-ingenieurs-mines-me.jpg",
        "code": "05 · Hiver 1979",
        "fileName": "S07-05-hiver-1979-centralia-ingenieurs-mines-me.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hiver 1979 à Centralia : ingénieurs des mines mesurant plus de 400 degrés dans les tuyaux de sondage fumants devant les maisons",
        "labelEn": "Hiver 1979 à Centralia : ingénieurs des mines mesurant plus de 400 degrés dans les tuyaux de sondage fumants devant les maisons"
      },
      {
        "driveId": "media/sujets/S-07/S07-06-derniers-hivers-habites-centralia-v-1982.jpg",
        "r2Url": "media/sujets/S-07/S07-06-derniers-hivers-habites-centralia-v-1982.jpg",
        "code": "06 · Souper familial pe.",
        "fileName": "S07-06-derniers-hivers-habites-centralia-v-1982.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Derniers hivers habités à Centralia (v. 1982) : souper familial pennsylvanien autour du ragoût chaud pendant que la cour fume dehors",
        "labelEn": "Derniers hivers habités à Centralia (v. 1982) : souper familial pennsylvanien autour du ragoût chaud pendant que la cour fume dehors"
      },
      {
        "driveId": "media/sujets/S-07/S07-07-centralia-vie-familiale-intergenerationn.jpg",
        "r2Url": "media/sujets/S-07/S07-07-centralia-vie-familiale-intergenerationn.jpg",
        "code": "07 · Vie familiale inte.",
        "fileName": "S07-07-centralia-vie-familiale-intergenerationn.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centralia : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Centralia : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-07/S07-08-fermeture-definitive-route-61-centralia.jpg",
        "r2Url": "media/sujets/S-07/S07-08-fermeture-definitive-route-61-centralia.jpg",
        "code": "08 · L'asphalte soulevé",
        "fileName": "S07-08-fermeture-definitive-route-61-centralia.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fermeture définitive de la Route 61 à Centralia (1993) : l'asphalte soulevé et fendu par l'affaissement des galeries consumées",
        "labelEn": "Fermeture définitive de la Route 61 à Centralia (1993) : l'asphalte soulevé et fendu par l'affaissement des galeries consumées"
      },
      {
        "driveId": "media/sujets/S-07/S07-09-centralia-implantation-geographique-reli.jpg",
        "r2Url": "media/sujets/S-07/S07-09-centralia-implantation-geographique-reli.jpg",
        "code": "09 · Implantation géogr.",
        "fileName": "S07-09-centralia-implantation-geographique-reli.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centralia : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Centralia : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-07/S07-10-centralia-vie-familiale-intergenerationn.jpg",
        "r2Url": "media/sujets/S-07/S07-10-centralia-vie-familiale-intergenerationn.jpg",
        "code": "10 · Vie familiale inte.",
        "fileName": "S07-10-centralia-vie-familiale-intergenerationn.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Centralia : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Centralia : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      }
    ],
    "code": "S-07",
    "title": "Centralia",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment l'incendie accidentel d'une veine de charbon souterraine a-t-il forcé l'évacuation complète de la ville minière de Centralia et brûle-t-il encore sous terre depuis soixante ans ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pennsylvanie",
    "approach": "Fondée au dix-neuvième siècle en Pennsylvanie sur un immense gisement d'anthracite, Centralia prospère avec deux mille habitants au-dessus d'un labyrinthe de galeries minières abandonnées.",
    "site": "Centralia, comté de Columbia, Pennsylvanie, États-Unis",
    "mapPlan": "Montagnes Appalaches → bassin houiller d'anthracite de Pennsylvanie → borough désert de Centralia",
    "howTo": "En mai dix-neuf cent soixante-deux, un brûlage de déchets en bordure d'une ancienne fosse enflamme un affleurement d'anthracite : alimenté en oxygène par les puits, le feu rampe sous les maisons à plus de quatre cents degrés.",
    "lat": 40.804,
    "lon": -76.34,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-10/S10-01-artisans-batisseurs-uvre-kolmanskop-selo.jpg",
        "r2Url": "media/sujets/S-10/S10-01-artisans-batisseurs-uvre-kolmanskop-selo.jpg",
        "code": "01 · Artisans et bâtiss.",
        "fileName": "S10-01-artisans-batisseurs-uvre-kolmanskop-selo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Kolmanskop selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Kolmanskop selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-10/S10-02-vue-large-kolmanskop-rendue-namib-toits.jpg",
        "r2Url": "media/sujets/S-10/S10-02-vue-large-kolmanskop-rendue-namib-toits.jpg",
        "code": "02 · ★ Toits penchés, r.",
        "fileName": "S10-02-vue-large-kolmanskop-rendue-namib-toits.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue large de Kolmanskop rendue au Namib : toits penchés, rails engloutis et vagues de dunes jusqu'à l'horizon atlantique",
        "labelEn": "Vue large de Kolmanskop rendue au Namib : toits penchés, rails engloutis et vagues de dunes jusqu'à l'horizon atlantique"
      },
      {
        "driveId": "media/sujets/S-10/S10-03-hauteur-yeux-habitant-decouvrant-kolmans.jpg",
        "r2Url": "media/sujets/S-10/S10-03-hauteur-yeux-habitant-decouvrant-kolmans.jpg",
        "code": "03 · Kolmanskop en plei.",
        "fileName": "S10-03-hauteur-yeux-habitant-decouvrant-kolmans.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Kolmanskop en pleine vie (Namibie)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Kolmanskop en pleine vie (Namibie)"
      },
      {
        "driveId": "media/sujets/S-10/S10-04-survie-aucune-source-dechargement-barils.jpg",
        "r2Url": "media/sujets/S-10/S10-04-survie-aucune-source-dechargement-barils.jpg",
        "code": "04 · Survie sans aucune",
        "fileName": "S10-04-survie-aucune-source-dechargement-barils.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Survie sans aucune source : déchargement des barils d'eau douce et livraison des pains de glace par le tramway à mules (1914)",
        "labelEn": "Survie sans aucune source : déchargement des barils d'eau douce et livraison des pains de glace par le tramway à mules (1914)"
      },
      {
        "driveId": "media/sujets/S-10/S10-05-hopital-kolmanskop-1912-premier-appareil.jpg",
        "r2Url": "media/sujets/S-10/S10-05-hopital-kolmanskop-1912-premier-appareil.jpg",
        "code": "05 · À l'hôpital",
        "fileName": "S10-05-hopital-kolmanskop-1912-premier-appareil.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "À l'hôpital de Kolmanskop (1912) : le premier appareil à rayons X d'Afrique australe, utilisé pour la médecine et le contrôle des diamants",
        "labelEn": "À l'hôpital de Kolmanskop (1912) : le premier appareil à rayons X d'Afrique australe, utilisé pour la médecine et le contrôle des diamants"
      },
      {
        "driveId": "media/sujets/S-10/S10-06-cuisine-habitee-kolmanskop-1922-glaciere.jpg",
        "r2Url": "media/sujets/S-10/S10-06-cuisine-habitee-kolmanskop-1922-glaciere.jpg",
        "code": "06 · Glacière en chêne",
        "fileName": "S10-06-cuisine-habitee-kolmanskop-1922-glaciere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine habitée de Kolmanskop en 1922 : glacière en chêne alimentée en glace, pain frais de la boulangerie, limonade et vivres importés",
        "labelEn": "Cuisine habitée de Kolmanskop en 1922 : glacière en chêne alimentée en glace, pain frais de la boulangerie, limonade et vivres importés"
      },
      {
        "driveId": "media/sujets/S-10/S10-07-1956-kolmanskop-depart-derniere-famille.jpg",
        "r2Url": "media/sujets/S-10/S10-07-1956-kolmanskop-depart-derniere-famille.jpg",
        "code": "07 · 1956 à Kolmanskop",
        "fileName": "S10-07-1956-kolmanskop-depart-derniere-famille.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "1956 à Kolmanskop : départ de la dernière famille vers le sud tandis que les premières langues de sable passent sous les portes",
        "labelEn": "1956 à Kolmanskop : départ de la dernière famille vers le sud tandis que les premières langues de sable passent sous les portes"
      },
      {
        "driveId": "media/sujets/S-10/S10-08-engloutissement-desert-dune-ondulee-metr.jpg",
        "r2Url": "media/sujets/S-10/S10-08-engloutissement-desert-dune-ondulee-metr.jpg",
        "code": "08 · Une dune ondulée",
        "fileName": "S10-08-engloutissement-desert-dune-ondulee-metr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'engloutissement par le désert : une dune ondulée d'un mètre de haut traversant les portes d'un salon peint en bleu ciel",
        "labelEn": "L'engloutissement par le désert : une dune ondulée d'un mètre de haut traversant les portes d'un salon peint en bleu ciel"
      },
      {
        "driveId": "media/sujets/S-10/S10-09-generations-reunies-kolmanskop-aine-mere.jpg",
        "r2Url": "media/sujets/S-10/S10-09-generations-reunies-kolmanskop-aine-mere.jpg",
        "code": "09 · Aîné, mère enceint.",
        "fileName": "S10-09-generations-reunies-kolmanskop-aine-mere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Kolmanskop : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Kolmanskop : aîné, mère enceinte, bébé emmailloté et enfants"
      },
      {
        "driveId": "media/sujets/S-10/S10-10-premieres-annees-kolmanskop-v-1910-equip.jpg",
        "r2Url": "media/sujets/S-10/S10-10-premieres-annees-kolmanskop-v-1910-equip.jpg",
        "code": "10 · Équipes tamisant",
        "fileName": "S10-10-premieres-annees-kolmanskop-v-1910-equip.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les premières années de Kolmanskop (v. 1910) : équipes tamisant le gravier diamantifère balayé par le vent du Namib",
        "labelEn": "Les premières années de Kolmanskop (v. 1910) : équipes tamisant le gravier diamantifère balayé par le vent du Namib"
      }
    ],
    "code": "S-10",
    "title": "Kolmanskop",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment une ville ultra-moderne dotée d'une usine à glace, d'un tramway et d'un appareil à rayons X a-t-elle surgi en plein désert de Namibie avant d'être engloutie par les dunes ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Namibie",
    "approach": "En dix-neuf cent huit, lorsqu'un cheminot ramasse un diamant brut dans le sable près de Lüderitz, des centaines de prospecteurs bâtissent Kolmanskop au cœur du Namib balayé par les vents.",
    "site": "Kolmanskop, désert du Namib, près de Lüderitz, Namibie",
    "mapPlan": "Désert du Namib → littoral atlantique de Lüderitz → Sperrgebiet diamantifère",
    "howTo": "Privée de toute source d'eau douce sur place, la cité survit grâce à des barils d'eau acheminés par train et par navire sur cent kilomètres, tout en produisant chaque jour des blocs de glace pour chaque foyer.",
    "lat": -26.703,
    "lon": 15.233,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-15/S15-01-avril-1986-techniciens-achevant-boulonne.jpg",
        "r2Url": "media/sujets/S-15/S15-01-avril-1986-techniciens-achevant-boulonne.jpg",
        "code": "01 · ★ Avril 1986",
        "fileName": "S15-01-avril-1986-techniciens-achevant-boulonne.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Avril 1986 : techniciens achevant de boulonner les nacelles jaunes toutes neuves de la grande roue prévue pour la fête du 1er Mai",
        "labelEn": "Avril 1986 : techniciens achevant de boulonner les nacelles jaunes toutes neuves de la grande roue prévue pour la fête du 1er Mai"
      },
      {
        "driveId": "media/sujets/S-15/S15-02-pripyat-vivante-ete-1985-jeunes-familles.jpg",
        "r2Url": "media/sujets/S-15/S15-02-pripyat-vivante-ete-1985-jeunes-familles.jpg",
        "code": "02 · Jeunes familles, p.",
        "fileName": "S15-02-pripyat-vivante-ete-1985-jeunes-familles.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pripyat vivante à l'été 1985 : jeunes familles, poussettes, grands-parents et massifs de cinquante mille rosiers sur l'avenue",
        "labelEn": "Pripyat vivante à l'été 1985 : jeunes familles, poussettes, grands-parents et massifs de cinquante mille rosiers sur l'avenue"
      },
      {
        "driveId": "media/sujets/S-15/S15-03-quotidien-ville-modele-1985-nageurs-trem.jpg",
        "r2Url": "media/sujets/S-15/S15-03-quotidien-ville-modele-1985-nageurs-trem.jpg",
        "code": "03 · Nageurs et tremplin",
        "fileName": "S15-03-quotidien-ville-modele-1985-nageurs-trem.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quotidien d'une ville modèle (1985) : nageurs et tremplin de la grande piscine couverte Azur baignée de soleil à Pripyat",
        "labelEn": "Quotidien d'une ville modèle (1985) : nageurs et tremplin de la grande piscine couverte Azur baignée de soleil à Pripyat"
      },
      {
        "driveId": "media/sujets/S-15/S15-04-table-familiale-appartement-lumineux-pri.jpg",
        "r2Url": "media/sujets/S-15/S15-04-table-familiale-appartement-lumineux-pri.jpg",
        "code": "04 · Borscht ukrainien.",
        "fileName": "S15-04-table-familiale-appartement-lumineux-pri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Table familiale dans un appartement lumineux de Pripyat (1985) : borscht ukrainien chaud, pain noir, cornichons et thé",
        "labelEn": "Table familiale dans un appartement lumineux de Pripyat (1985) : borscht ukrainien chaud, pain noir, cornichons et thé"
      },
      {
        "driveId": "media/sujets/S-15/S15-05-27-avril-1986-14-h-file.jpg",
        "r2Url": "media/sujets/S-15/S15-05-27-avril-1986-14-h-file.jpg",
        "code": "05 · 27 avril 1986",
        "fileName": "S15-05-27-avril-1986-14-h-file.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "27 avril 1986 à 14 h : la file interminable des 1 200 autobus embarquant les 49 000 habitants de Pripyat avec une valise pour trois jours",
        "labelEn": "27 avril 1986 à 14 h : la file interminable des 1 200 autobus embarquant les 49 000 habitants de Pripyat avec une valise pour trois jours"
      },
      {
        "driveId": "media/sujets/S-15/S15-06-mesures-scientifiques-rues-vides-pripyat.jpg",
        "r2Url": "media/sujets/S-15/S15-06-mesures-scientifiques-rues-vides-pripyat.jpg",
        "code": "06 · Dosimétristes rele.",
        "fileName": "S15-06-mesures-scientifiques-rues-vides-pripyat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mesures scientifiques dans les rues vides de Pripyat (mai 1986) : dosimétristes relevant les compteurs analogiques DP-5V",
        "labelEn": "Mesures scientifiques dans les rues vides de Pripyat (mai 1986) : dosimétristes relevant les compteurs analogiques DP-5V"
      },
      {
        "driveId": "media/sujets/S-15/S15-07-quarante-ans-entretien-humain-comment-ge.jpg",
        "r2Url": "media/sujets/S-15/S15-07-quarante-ans-entretien-humain-comment-ge.jpg",
        "code": "07 · Comment le gel",
        "fileName": "S15-07-quarante-ans-entretien-humain-comment-ge.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quarante ans sans entretien humain : comment le gel hivernal et les racines de bouleaux fendent et soulèvent les dalles de béton",
        "labelEn": "Quarante ans sans entretien humain : comment le gel hivernal et les racines de bouleaux fendent et soulèvent les dalles de béton"
      },
      {
        "driveId": "media/sujets/S-15/S15-08-salle-classe-pripyat-restee-printemps-19.jpg",
        "r2Url": "media/sujets/S-15/S15-08-salle-classe-pripyat-restee-printemps-19.jpg",
        "code": "08 · Une salle",
        "fileName": "S15-08-salle-classe-pripyat-restee-printemps-19.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Une salle de classe de Pripyat restée au printemps 1986, les branches vertes de la forêt touchant désormais les fenêtres du 3e étage",
        "labelEn": "Une salle de classe de Pripyat restée au printemps 1986, les branches vertes de la forêt touchant désormais les fenêtres du 3e étage"
      },
      {
        "driveId": "media/sujets/S-15/S15-09-renaissance-ecologique-reserve-petit-tro.jpg",
        "r2Url": "media/sujets/S-15/S15-09-renaissance-ecologique-reserve-petit-tro.jpg",
        "code": "09 · Un petit troupeau",
        "fileName": "S15-09-renaissance-ecologique-reserve-petit-tro.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Renaissance écologique dans la réserve : un petit troupeau de chevaux sauvages de Przewalski traversant une allée boisée près de Pripyat",
        "labelEn": "Renaissance écologique dans la réserve : un petit troupeau de chevaux sauvages de Przewalski traversant une allée boisée près de Pripyat"
      },
      {
        "driveId": "media/sujets/S-15/S15-10-grande-roue-jaune-immobile-pripyat-aujou.jpg",
        "r2Url": "media/sujets/S-15/S15-10-grande-roue-jaune-immobile-pripyat-aujou.jpg",
        "code": "10 · Grande roue jaune",
        "fileName": "S15-10-grande-roue-jaune-immobile-pripyat-aujou.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande roue jaune immobile de Pripyat aujourd'hui dominée par la canopée dorée de la forêt d'automne",
        "labelEn": "La grande roue jaune immobile de Pripyat aujourd'hui dominée par la canopée dorée de la forêt d'automne"
      }
    ],
    "code": "S-15",
    "title": "Pripyat",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment une ville modèle de cinquante mille jeunes habitants a-t-elle été évacuée en trois heures seulement au printemps dix-neuf cent quatre-vingt-six, restant figée au milieu d'une forêt ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Ukraine",
    "approach": "Fondée en dix-neuf cent soixante-dix en Ukraine au bord de la rivière Pripiat, la jeune cité atomique offre avenues arborées, palais de la culture, piscine et parc d'attractions aux familles d'ingénieurs.",
    "site": "Pripyat, oblast de Kiev / Polésie, Ukraine",
    "mapPlan": "Bassin du Dniepr → marais de Polésie → centrale de Tchernobyl et ville neuve de Pripyat",
    "howTo": "Trente-six heures après l'accident du réacteur quatre situé à trois kilomètres, une colonne de mille deux cents autobus évacue tous les quartiers en un seul après-midi avec consigne de n'emporter que l'essentiel pour trois jours.",
    "lat": 51.405,
    "lon": 30.054,
    "linkedPlaceId": null,
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-01/S01-01-tentatives-sauvegarde-v-1968-macons-posa.jpg",
        "r2Url": "media/sujets/S-01/S01-01-tentatives-sauvegarde-v-1968-macons-posa.jpg",
        "code": "01 · Tentatives de sauv.",
        "fileName": "S01-01-tentatives-sauvegarde-v-1968-macons-posa.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tentatives de sauvegarde (v. 1968) : maçons posant des témoins en plâtre sur les fissures et des étais de châtaignier entre deux ruelles",
        "labelEn": "Tentatives de sauvegarde (v. 1968) : maçons posant des témoins en plâtre sur les fissures et des étais de châtaignier entre deux ruelles"
      },
      {
        "driveId": "media/sujets/S-01/S01-02-craco-vivante-1950-basilicate-paysans-re.jpg",
        "r2Url": "media/sujets/S-01/S01-02-craco-vivante-1950-basilicate-paysans-re.jpg",
        "code": "02 · ★ Paysans remontant",
        "fileName": "S01-02-craco-vivante-1950-basilicate-paysans-re.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Craco vivante vers 1950 en Basilicate : paysans remontant les sacs de blé dur à dos de mules par les ruelles en escaliers",
        "labelEn": "Craco vivante vers 1950 en Basilicate : paysans remontant les sacs de blé dur à dos de mules par les ruelles en escaliers"
      },
      {
        "driveId": "media/sujets/S-01/S01-03-cuisine-paysanne-craco-annees-1950-facon.jpg",
        "r2Url": "media/sujets/S-01/S01-03-cuisine-paysanne-craco-annees-1950-facon.jpg",
        "code": "03 · Façonnage des pâtes",
        "fileName": "S01-03-cuisine-paysanne-craco-annees-1950-facon.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine paysanne à Craco dans les années 1950 : façonnage des pâtes de blé dur, pain cuit au four communal, huile d'olive et poivrons séchés",
        "labelEn": "Cuisine paysanne à Craco dans les années 1950 : façonnage des pâtes de blé dur, pain cuit au four communal, huile d'olive et poivrons séchés"
      },
      {
        "driveId": "media/sujets/S-01/S01-04-piege-geologique-craco-piton-rocheux-pos.jpg",
        "r2Url": "media/sujets/S-01/S01-04-piege-geologique-craco-piton-rocheux-pos.jpg",
        "code": "04 · Le piton rocheux",
        "fileName": "S01-04-piege-geologique-craco-piton-rocheux-pos.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le piège géologique sous Craco : le piton rocheux posé sur les pentes d'argile marine friable creusées de ravines (calanchi)",
        "labelEn": "Le piège géologique sous Craco : le piton rocheux posé sur les pentes d'argile marine friable creusées de ravines (calanchi)"
      },
      {
        "driveId": "media/sujets/S-01/S01-05-exode-vallee-1964-familles-toutes-genera.jpg",
        "r2Url": "media/sujets/S-01/S01-05-exode-vallee-1964-familles-toutes-genera.jpg",
        "code": "05 · Exode",
        "fileName": "S01-05-exode-vallee-1964-familles-toutes-genera.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'exode vers la vallée (1964) : familles toutes générations descendant leurs biens par la route en lacets loin du bourg fissuré",
        "labelEn": "L'exode vers la vallée (1964) : familles toutes générations descendant leurs biens par la route en lacets loin du bourg fissuré"
      },
      {
        "driveId": "media/sujets/S-01/S01-06-architecture-sociale-figee-craco-palais.jpg",
        "r2Url": "media/sujets/S-01/S01-06-architecture-sociale-figee-craco-palais.jpg",
        "code": "06 · Les palais nobles",
        "fileName": "S01-06-architecture-sociale-figee-craco-palais.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Architecture sociale figée à Craco : les palais nobles du XVIIe siècle aux balcons en fer forgé dominant les petites maisons paysannes",
        "labelEn": "Architecture sociale figée à Craco : les palais nobles du XVIIe siècle aux balcons en fer forgé dominant les petites maisons paysannes"
      },
      {
        "driveId": "media/sujets/S-01/S01-07-campagne-restee-vivante-pied-bourg-fanto.jpg",
        "r2Url": "media/sujets/S-01/S01-07-campagne-restee-vivante-pied-bourg-fanto.jpg",
        "code": "07 · Récolte des olives",
        "fileName": "S01-07-campagne-restee-vivante-pied-bourg-fanto.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La campagne restée vivante au pied du bourg fantôme : récolte des olives dans la vallée sous la silhouette déserte de Craco",
        "labelEn": "La campagne restée vivante au pied du bourg fantôme : récolte des olives dans la vallée sous la silhouette déserte de Craco"
      },
      {
        "driveId": "media/sujets/S-01/S01-08-silence-arcs-pierre-deserts-craco-apres.jpg",
        "r2Url": "media/sujets/S-01/S01-08-silence-arcs-pierre-deserts-craco-apres.jpg",
        "code": "08 · Rayons de soleil",
        "fileName": "S01-08-silence-arcs-pierre-deserts-craco-apres.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Silence sous les arcs de pierre déserts de Craco après le séisme d'Irpinia de 1980 : rayons de soleil sur les stucs anciens",
        "labelEn": "Silence sous les arcs de pierre déserts de Craco après le séisme d'Irpinia de 1980 : rayons de soleil sur les stucs anciens"
      },
      {
        "driveId": "media/sujets/S-01/S01-09-crepuscule-dore-ville-fantome-suspendue.jpg",
        "r2Url": "media/sujets/S-01/S01-09-crepuscule-dore-ville-fantome-suspendue.jpg",
        "code": "09 · Mille ans",
        "fileName": "S01-09-crepuscule-dore-ville-fantome-suspendue.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Crépuscule doré sur la ville fantôme suspendue de Craco : mille ans de pierre immobile au-dessus des vagues d'argile",
        "labelEn": "Crépuscule doré sur la ville fantôme suspendue de Craco : mille ans de pierre immobile au-dessus des vagues d'argile"
      },
      {
        "driveId": "media/sujets/S-01/S01-10-hiver-1963-craco-apres-pluies-diluvienne.jpg",
        "r2Url": "media/sujets/S-01/S01-10-hiver-1963-craco-apres-pluies-diluvienne.jpg",
        "code": "10 · Hiver 1963",
        "fileName": "S01-10-hiver-1963-craco-apres-pluies-diluvienne.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hiver 1963 à Craco : après les pluies diluviennes, la marne argileuse gorgée d'eau cède et fissure les murs du quartier bas",
        "labelEn": "Hiver 1963 à Craco : après les pluies diluviennes, la marne argileuse gorgée d'eau cède et fissure les murs du quartier bas"
      }
    ],
    "code": "S-01",
    "title": "Craco",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Pourquoi le bourg médiéval de Craco, perché depuis mille ans sur un piton rocheux d'Italie du Sud, a-t-il dû être abandonné rue par rue au vingtième siècle ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Italie",
    "approach": "Érigé autour d'une tour normande du onzième siècle en Basilicate, Craco domine des collines de blé et d'oliviers mais repose sur des ravines d'argile friable appelées calanchi.",
    "site": "Craco, province de Matera, Basilicate, Italie",
    "mapPlan": "Italie du Sud → vallée du Cavone → calanques argileuses et éperon de Craco",
    "howTo": "Dans les années soixante, le poids de nouvelles canalisations et de fortes pluies déstabilisent la marne argileuse sous les fondations en pierre, provoquant des glissements de terrain irréversibles.",
    "lat": 40.378,
    "lon": 16.44,
    "linkedPlaceId": null,
    "baseHearts": 29
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-20/S20-01-message-adieu-villageois-epingle-porche.jpg",
        "r2Url": "media/sujets/S-20/S20-01-message-adieu-villageois-epingle-porche.jpg",
        "code": "01 · ★ Message d'adieu",
        "fileName": "S20-01-message-adieu-villageois-epingle-porche.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le message d'adieu des villageois épinglé sur le porche en chêne de l'église St Mary (décembre 1943)",
        "labelEn": "Le message d'adieu des villageois épinglé sur le porche en chêne de l'église St Mary (décembre 1943)"
      },
      {
        "driveId": "media/sujets/S-20/S20-02-hauteur-yeux-habitant-decouvrant-village.jpg",
        "r2Url": "media/sujets/S-20/S20-02-hauteur-yeux-habitant-decouvrant-village.jpg",
        "code": "02 · Village de Tyneham",
        "fileName": "S20-02-hauteur-yeux-habitant-decouvrant-village.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Le village de Tyneham en pleine vie (Angleterre)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Le village de Tyneham en pleine vie (Angleterre)"
      },
      {
        "driveId": "media/sujets/S-20/S20-03-salle-classe-ecole-tyneham-restee-intact.jpg",
        "r2Url": "media/sujets/S-20/S20-03-salle-classe-ecole-tyneham-restee-intact.jpg",
        "code": "03 · Salle de classe",
        "fileName": "S20-03-salle-classe-ecole-tyneham-restee-intact.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La salle de classe de l'école de Tyneham restée intacte au lendemain du départ (décembre 1943)",
        "labelEn": "La salle de classe de l'école de Tyneham restée intacte au lendemain du départ (décembre 1943)"
      },
      {
        "driveId": "media/sujets/S-20/S20-04-pecheurs-tyneham-tirant-leur-barque-gale.jpg",
        "r2Url": "media/sujets/S-20/S20-04-pecheurs-tyneham-tirant-leur-barque-gale.jpg",
        "code": "04 · Pêcheurs de Tyneham",
        "fileName": "S20-04-pecheurs-tyneham-tirant-leur-barque-gale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pêcheurs de Tyneham tirant leur barque sur les galets de Worbarrow Bay avant la réquisition (1943)",
        "labelEn": "Pêcheurs de Tyneham tirant leur barque sur les galets de Worbarrow Bay avant la réquisition (1943)"
      },
      {
        "driveId": "media/sujets/S-20/S20-05-cottages-pierre-toiture-vallon-silencieu.jpg",
        "r2Url": "media/sujets/S-20/S20-05-cottages-pierre-toiture-vallon-silencieu.jpg",
        "code": "05 · Cottages en pierre",
        "fileName": "S20-05-cottages-pierre-toiture-vallon-silencieu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les cottages en pierre sans toiture dans le vallon silencieux de Tyneham préservé depuis 1943",
        "labelEn": "Les cottages en pierre sans toiture dans le vallon silencieux de Tyneham préservé depuis 1943"
      },
      {
        "driveId": "media/sujets/S-20/S20-06-vallon-paisible-tyneham-dorset-avant-gue.jpg",
        "r2Url": "media/sujets/S-20/S20-06-vallon-paisible-tyneham-dorset-avant-gue.jpg",
        "code": "06 · Chaumières en pier.",
        "fileName": "S20-06-vallon-paisible-tyneham-dorset-avant-gue.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le vallon paisible de Tyneham dans le Dorset avant la guerre (v. 1938) : chaumières en pierre de Purbeck, église et troupeau de moutons",
        "labelEn": "Le vallon paisible de Tyneham dans le Dorset avant la guerre (v. 1938) : chaumières en pierre de Purbeck, église et troupeau de moutons"
      },
      {
        "driveId": "media/sujets/S-20/S20-07-pecheurs-tyneham-galets-worbarrow-bay-v.jpg",
        "r2Url": "media/sujets/S-20/S20-07-pecheurs-tyneham-galets-worbarrow-bay-v.jpg",
        "code": "07 · Barques à clin",
        "fileName": "S20-07-pecheurs-tyneham-galets-worbarrow-bay-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les pêcheurs de Tyneham sur les galets de Worbarrow Bay (v. 1935) : barques à clin en bois et casiers à homards tressés en osier",
        "labelEn": "Les pêcheurs de Tyneham sur les galets de Worbarrow Bay (v. 1935) : barques à clin en bois et casiers à homards tressés en osier"
      },
      {
        "driveId": "media/sujets/S-20/S20-08-foyer-chaumiere-tyneham-1942-cuisiniere.jpg",
        "r2Url": "media/sujets/S-20/S20-08-foyer-chaumiere-tyneham-1942-cuisiniere.jpg",
        "code": "08 · Cuisinière en fonte",
        "fileName": "S20-08-foyer-chaumiere-tyneham-1942-cuisiniere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foyer d'une chaumière de Tyneham en 1942 : cuisinière en fonte au charbon, miche de pain de campagne, beurre de ferme et thé",
        "labelEn": "Foyer d'une chaumière de Tyneham en 1942 : cuisinière en fonte au charbon, miche de pain de campagne, beurre de ferme et thé"
      },
      {
        "driveId": "media/sujets/S-20/S20-09-petite-ecole-pierre-tyneham-automne-1943.jpg",
        "r2Url": "media/sujets/S-20/S20-09-petite-ecole-pierre-tyneham-automne-1943.jpg",
        "code": "09 · L'institutrice",
        "fileName": "S20-09-petite-ecole-pierre-tyneham-automne-1943.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans la petite école en pierre de Tyneham à l'automne 1943 : l'institutrice et les enfants devant le poêle et les porte-manteaux",
        "labelEn": "Dans la petite école en pierre de Tyneham à l'automne 1943 : l'institutrice et les enfants devant le poêle et les porte-manteaux"
      },
      {
        "driveId": "media/sujets/S-20/S20-10-depart-familles-cottages-pierre-purbeck.jpg",
        "r2Url": "media/sujets/S-20/S20-10-depart-familles-cottages-pierre-purbeck.jpg",
        "code": "10 · Départ des familles",
        "fileName": "S20-10-depart-familles-cottages-pierre-purbeck.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Départ des familles des cottages en pierre de Purbeck lors de l'évacuation de Tyneham (décembre 1943)",
        "labelEn": "Départ des familles des cottages en pierre de Purbeck lors de l'évacuation de Tyneham (décembre 1943)"
      }
    ],
    "code": "S-20",
    "title": "Le village de Tyneham",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Pourquoi tous les habitants du village côtier anglais de Tyneham ont-ils laissé un mot sur la porte de leur église avant de partir en décembre dix-neuf cent quarante-trois, sans jamais pouvoir revenir ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Angleterre",
    "approach": "Niché dans un vallon verdoyant du Dorset face à la Manche, Tyneham vit paisiblement depuis des siècles de pêche, d'élevage de moutons et de chaumières en pierre de Purbeck.",
    "site": "Tyneham, île de Purbeck, Dorset, Angleterre, Royaume-Uni",
    "mapPlan": "Manche → Jurassic Coast → vallée isolée de Tyneham et champ de tir de Lulworth",
    "howTo": "En novembre dix-neuf cent quarante-trois, pour préparer le débarquement allié de Normandie, l'armée britannique réquisitionne toute la vallée afin d'entraîner les chars au tir réel avec trente jours de préavis.",
    "lat": 50.619,
    "lon": -2.168,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-09/S09-01-extraction-concassage-minerai-caliche-pa.jpg",
        "r2Url": "media/sujets/S-09/S09-01-extraction-concassage-minerai-caliche-pa.jpg",
        "code": "01 · Extraction et conc.",
        "fileName": "S09-01-extraction-concassage-minerai-caliche-pa.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Extraction et concassage du minerai de caliche dans la pampa chilienne",
        "labelEn": "Extraction et concassage du minerai de caliche dans la pampa chilienne"
      },
      {
        "driveId": "media/sujets/S-09/S09-02-place-centrale-avenues-sablonneuses-humb.jpg",
        "r2Url": "media/sujets/S-09/S09-02-place-centrale-avenues-sablonneuses-humb.jpg",
        "code": "02 · ★ Place centrale",
        "fileName": "S09-02-place-centrale-avenues-sablonneuses-humb.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Place centrale et avenues sablonneuses de Humberstone en pleine vie (1936)",
        "labelEn": "Place centrale et avenues sablonneuses de Humberstone en pleine vie (1936)"
      },
      {
        "driveId": "media/sujets/S-09/S09-03-magasin-general-pulperia-humberstone-jet.jpg",
        "r2Url": "media/sujets/S-09/S09-03-magasin-general-pulperia-humberstone-jet.jpg",
        "code": "03 · Jetons fichas",
        "fileName": "S09-03-magasin-general-pulperia-humberstone-jet.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Magasin general pulperia de Humberstone : jetons fichas et sacs de farine",
        "labelEn": "Magasin general pulperia de Humberstone : jetons fichas et sacs de farine"
      },
      {
        "driveId": "media/sujets/S-09/S09-04-theatre-bois-pin-oregon-humberstone-lors.jpg",
        "r2Url": "media/sujets/S-09/S09-04-theatre-bois-pin-oregon-humberstone-lors.jpg",
        "code": "04 · Theatre en bois",
        "fileName": "S09-04-theatre-bois-pin-oregon-humberstone-lors.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Theatre en bois de pin d'Oregon de Humberstone lors d'une soiree ouvriere",
        "labelEn": "Theatre en bois de pin d'Oregon de Humberstone lors d'une soiree ouvriere"
      },
      {
        "driveId": "media/sujets/S-09/S09-05-piscine-fonte-rivete-humberstone-remplie.jpg",
        "r2Url": "media/sujets/S-09/S09-05-piscine-fonte-rivete-humberstone-remplie.jpg",
        "code": "05 · Piscine en fonte",
        "fileName": "S09-05-piscine-fonte-rivete-humberstone-remplie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Piscine en fonte rivete de Humberstone remplie d'eau saumatre au desert",
        "labelEn": "Piscine en fonte rivete de Humberstone remplie d'eau saumatre au desert"
      },
      {
        "driveId": "media/sujets/S-09/S09-06-plaine-hyper-aride-desert-atacama-autour.jpg",
        "r2Url": "media/sujets/S-09/S09-06-plaine-hyper-aride-desert-atacama-autour.jpg",
        "code": "06 · Plaine hyper-aride",
        "fileName": "S09-06-plaine-hyper-aride-desert-atacama-autour.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Plaine hyper-aride du desert d'Atacama autour du gisement de salpetre",
        "labelEn": "Plaine hyper-aride du desert d'Atacama autour du gisement de salpetre"
      },
      {
        "driveId": "media/sujets/S-09/S09-07-wagons-voie-etroite-mules-repos-chargean.jpg",
        "r2Url": "media/sujets/S-09/S09-07-wagons-voie-etroite-mules-repos-chargean.jpg",
        "code": "07 · Wagons sur voie",
        "fileName": "S09-07-wagons-voie-etroite-mules-repos-chargean.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Wagons sur voie etroite et mules au repos chargeant les sacs de nitrate",
        "labelEn": "Wagons sur voie etroite et mules au repos chargeant les sacs de nitrate"
      },
      {
        "driveId": "media/sujets/S-09/S09-08-ville-fantome-humberstone-balayee-vent-s.jpg",
        "r2Url": "media/sujets/S-09/S09-08-ville-fantome-humberstone-balayee-vent-s.jpg",
        "code": "08 · Ville fantome",
        "fileName": "S09-08-ville-fantome-humberstone-balayee-vent-s.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ville fantome de Humberstone balayee par le vent sec de l'Atacama",
        "labelEn": "Ville fantome de Humberstone balayee par le vent sec de l'Atacama"
      },
      {
        "driveId": "media/sujets/S-09/S09-09-bacs-lixiviation-shanks-tuyauteries-fer.jpg",
        "r2Url": "media/sujets/S-09/S09-09-bacs-lixiviation-shanks-tuyauteries-fer.jpg",
        "code": "09 · Bacs de lixiviation",
        "fileName": "S09-09-bacs-lixiviation-shanks-tuyauteries-fer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bacs de lixiviation Shanks et tuyauteries en fer de l'usine Humberstone",
        "labelEn": "Bacs de lixiviation Shanks et tuyauteries en fer de l'usine Humberstone"
      },
      {
        "driveId": "media/sujets/S-09/S09-10-ouvriers-pampinos-chemise-toile-chapeau.jpg",
        "r2Url": "media/sujets/S-09/S09-10-ouvriers-pampinos-chemise-toile-chapeau.jpg",
        "code": "10 · Ouvriers pampinos",
        "fileName": "S09-10-ouvriers-pampinos-chemise-toile-chapeau.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ouvriers pampinos en chemise de toile et chapeau devant l'atelier (1935)",
        "labelEn": "Ouvriers pampinos en chemise de toile et chapeau devant l'atelier (1935)"
      }
    ],
    "code": "S-09",
    "title": "Humberstone",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment la production du salpêtre organisait-elle la journée d’une famille ouvrière ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chili",
    "approach": "Suivre un trajet à Humberstone entre logement, lieu de travail et services du village.",
    "site": "Usine de salpêtre de Humberstone, désert d'Atacama, Chili",
    "mapPlan": "Désert d'Atacama → pampa du Tamarugal → bureau de salpêtre de Humberstone",
    "howTo": "Chaîne industrielle du caliche : extraction de minerai dans le désert aride, lixiviation à la vapeur dans l'usine et paiement des mineurs en jetons d'entreprise",
    "lat": -20.206,
    "lon": -69.794,
    "linkedPlaceId": null,
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-17/S17-01-menuisiers-macons-assyriens-amenageant-c.jpg",
        "r2Url": "media/sujets/S-17/S17-01-menuisiers-macons-assyriens-amenageant-c.jpg",
        "code": "01 · Menuisiers et maco.",
        "fileName": "S17-01-menuisiers-macons-assyriens-amenageant-c.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Menuisiers et macons assyriens amenageant les casiers en cedre de la bibliotheque du Palais Nord",
        "labelEn": "Menuisiers et macons assyriens amenageant les casiers en cedre de la bibliotheque du Palais Nord"
      },
      {
        "driveId": "media/sujets/S-17/S17-02-outillage-scribe-assyrien-argile-fine-ti.jpg",
        "r2Url": "media/sujets/S-17/S17-02-outillage-scribe-assyrien-argile-fine-ti.jpg",
        "code": "02 · Argile fine",
        "fileName": "S17-02-outillage-scribe-assyrien-argile-fine-ti.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage du scribe assyrien : argile fine du Tigre et calame de roseau imprimant le cuneiforme",
        "labelEn": "Outillage du scribe assyrien : argile fine du Tigre et calame de roseau imprimant le cuneiforme"
      },
      {
        "driveId": "media/sujets/S-17/S17-03-site-ninive-650-av-n-e.jpg",
        "r2Url": "media/sujets/S-17/S17-03-site-ninive-650-av-n-e.jpg",
        "code": "03 · ★ Remparts en briq.",
        "fileName": "S17-03-site-ninive-650-av-n-e.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site de Ninive vers 650 av. n. e. : remparts en brique crue et tell de Kuyunjik au bord du Tigre",
        "labelEn": "Site de Ninive vers 650 av. n. e. : remparts en brique crue et tell de Kuyunjik au bord du Tigre"
      },
      {
        "driveId": "media/sujets/S-17/S17-04-grande-salle-archives-ashurbanipal-achev.jpg",
        "r2Url": "media/sujets/S-17/S17-04-grande-salle-archives-ashurbanipal-achev.jpg",
        "code": "04 · Milliers de tablet.",
        "fileName": "S17-04-grande-salle-archives-ashurbanipal-achev.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande salle d'archives d'Ashurbanipal achevee : milliers de tablettes classees par etiquettes",
        "labelEn": "Grande salle d'archives d'Ashurbanipal achevee : milliers de tablettes classees par etiquettes"
      },
      {
        "driveId": "media/sujets/S-17/S17-05-roi-ashurbanipal-son-chef-scribe-examina.jpg",
        "r2Url": "media/sujets/S-17/S17-05-roi-ashurbanipal-son-chef-scribe-examina.jpg",
        "code": "05 · Roi Ashurbanipal",
        "fileName": "S17-05-roi-ashurbanipal-son-chef-scribe-examina.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le roi Ashurbanipal et son chef-scribe examinant une tablette d'argile fraiche en cuneiforme",
        "labelEn": "Le roi Ashurbanipal et son chef-scribe examinant une tablette d'argile fraiche en cuneiforme"
      },
      {
        "driveId": "media/sujets/S-17/S17-06-cuisson-tablettes-royales-argile-four-vo.jpg",
        "r2Url": "media/sujets/S-17/S17-06-cuisson-tablettes-royales-argile-four-vo.jpg",
        "code": "06 · Cuisson des tablet.",
        "fileName": "S17-06-cuisson-tablettes-royales-argile-four-vo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisson des tablettes royales d'argile dans un four voute en briques a Ninive",
        "labelEn": "Cuisson des tablettes royales d'argile dans un four voute en briques a Ninive"
      },
      {
        "driveId": "media/sujets/S-17/S17-07-scribes-copiant-epopee-gilgamesh-presage.jpg",
        "r2Url": "media/sujets/S-17/S17-07-scribes-copiant-epopee-gilgamesh-presage.jpg",
        "code": "07 · Scribes copiant l.",
        "fileName": "S17-07-scribes-copiant-epopee-gilgamesh-presage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Scribes copiant l'Epopee de Gilgamesh et les presages astraux a la lampe a huile de sesame",
        "labelEn": "Scribes copiant l'Epopee de Gilgamesh et les presages astraux a la lampe a huile de sesame"
      },
      {
        "driveId": "media/sujets/S-17/S17-08-mules-bat-repos-livrant-palais-ninive.jpg",
        "r2Url": "media/sujets/S-17/S17-08-mules-bat-repos-livrant-palais-ninive.jpg",
        "code": "08 · Mules de bat",
        "fileName": "S17-08-mules-bat-repos-livrant-palais-ninive.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mules de bat au repos livrant au palais de Ninive des paniers de tablettes venues de Babylone",
        "labelEn": "Mules de bat au repos livrant au palais de Ninive des paniers de tablettes venues de Babylone"
      },
      {
        "driveId": "media/sujets/S-17/S17-09-medecin-assyrien-consultant-tablettes-bo.jpg",
        "r2Url": "media/sujets/S-17/S17-09-medecin-assyrien-consultant-tablettes-bo.jpg",
        "code": "09 · Medecin assyrien c.",
        "fileName": "S17-09-medecin-assyrien-consultant-tablettes-bo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Medecin assyrien consultant les tablettes botaniques devant plantes sechees et mortier de pierre",
        "labelEn": "Medecin assyrien consultant les tablettes botaniques devant plantes sechees et mortier de pierre"
      },
      {
        "driveId": "media/sujets/S-17/S17-10-redecouverte-kuyunjik-1853-degagement-ta.jpg",
        "r2Url": "media/sujets/S-17/S17-10-redecouverte-kuyunjik-1853-degagement-ta.jpg",
        "code": "10 · Redecouverte a Kuy.",
        "fileName": "S17-10-redecouverte-kuyunjik-1853-degagement-ta.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Redecouverte a Kuyunjik (1853) : degagement des tablettes cuites dans la couche d'incendie",
        "labelEn": "Redecouverte a Kuyunjik (1853) : degagement des tablettes cuites dans la couche d'incendie"
      }
    ],
    "code": "S-17",
    "title": "La bibliothèque d'Ashurbanipal",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment des textes gravés dans l’argile ont-ils traversé les siècles ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Ninive, Assyrie, VIIe siècle av. n. è.",
    "approach": "Suivre une tablette de sa fabrication à sa lecture moderne, en montrant ce que révèlent ses traces.",
    "site": "Kouyunjik (Ninive), près de Mossoul, Haute-Mésopotamie, Irak",
    "mapPlan": "Vallée du Tigre → empire néo-assyrien → acropole de Kouyunjik à Ninive",
    "howTo": "Chaîne du livre cunéiforme : rédaction sur argile fraîche au stylet de roseau, classification en paniers étiquetés et cuisson involontaire préservatrice lors du sac de 612 av. n. è.",
    "lat": 36.359,
    "lon": 43.152,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-08/S08-01-moisson-charrette-boeufs-limousins-repos.jpg",
        "r2Url": "media/sujets/S-08/S08-01-moisson-charrette-boeufs-limousins-repos.jpg",
        "code": "01 · Moisson et charret.",
        "fileName": "S08-01-moisson-charrette-boeufs-limousins-repos.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moisson et charrette a boeufs limousins au repos dans les pres de la Glane",
        "labelEn": "Moisson et charrette a boeufs limousins au repos dans les pres de la Glane"
      },
      {
        "driveId": "media/sujets/S-08/S08-02-lumiere-douce-soir-murs-granit-preserves.jpg",
        "r2Url": "media/sujets/S-08/S08-02-lumiere-douce-soir-murs-granit-preserves.jpg",
        "code": "02 · ★ Lumiere douce",
        "fileName": "S08-02-lumiere-douce-soir-murs-granit-preserves.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumiere douce du soir sur les murs de granit preserves du village memoire",
        "labelEn": "Lumiere douce du soir sur les murs de granit preserves du village memoire"
      },
      {
        "driveId": "media/sujets/S-08/S08-03-boulanger-forgeron-familles-devant-comme.jpg",
        "r2Url": "media/sujets/S-08/S08-03-boulanger-forgeron-familles-devant-comme.jpg",
        "code": "03 · Boulanger, forgeron",
        "fileName": "S08-03-boulanger-forgeron-familles-devant-comme.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulanger, forgeron et familles devant les commerces en granit (1938)",
        "labelEn": "Boulanger, forgeron et familles devant les commerces en granit (1938)"
      },
      {
        "driveId": "media/sujets/S-08/S08-04-outils-artisanat-rural-limousin-1938-mac.jpg",
        "r2Url": "media/sujets/S-08/S08-04-outils-artisanat-rural-limousin-1938-mac.jpg",
        "code": "04 · Outils d'artisanat.",
        "fileName": "S08-04-outils-artisanat-rural-limousin-1938-mac.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outils d'artisanat rural limousin de 1938 et machine a coudre ancienne",
        "labelEn": "Outils d'artisanat rural limousin de 1938 et machine a coudre ancienne"
      },
      {
        "driveId": "media/sujets/S-08/S08-05-tramway-electrique-departemental-haute-v.jpg",
        "r2Url": "media/sujets/S-08/S08-05-tramway-electrique-departemental-haute-v.jpg",
        "code": "05 · Tramway electrique.",
        "fileName": "S08-05-tramway-electrique-departemental-haute-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le tramway electrique departemental de Haute-Vienne arrivant au bourg (1938)",
        "labelEn": "Le tramway electrique departemental de Haute-Vienne arrivant au bourg (1938)"
      },
      {
        "driveId": "media/sujets/S-08/S08-06-salle-classe-communale-limousine-1938-pu.jpg",
        "r2Url": "media/sujets/S-08/S08-06-salle-classe-communale-limousine-1938-pu.jpg",
        "code": "06 · Pupitres en bois",
        "fileName": "S08-06-salle-classe-communale-limousine-1938-pu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle de classe communale limousine en 1938 : pupitres en bois et cartes",
        "labelEn": "Salle de classe communale limousine en 1938 : pupitres en bois et cartes"
      },
      {
        "driveId": "media/sujets/S-08/S08-07-vallon-paisible-glane-limousin-pont-pier.jpg",
        "r2Url": "media/sujets/S-08/S08-07-vallon-paisible-glane-limousin-pont-pier.jpg",
        "code": "07 · Vallon paisible",
        "fileName": "S08-07-vallon-paisible-glane-limousin-pont-pier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vallon paisible de la Glane en Limousin et pont de pierre vers 1938",
        "labelEn": "Vallon paisible de la Glane en Limousin et pont de pierre vers 1938"
      },
      {
        "driveId": "media/sujets/S-08/S08-08-forgeron-charron-oradour-ajustant-roue-b.jpg",
        "r2Url": "media/sujets/S-08/S08-08-forgeron-charron-oradour-ajustant-roue-b.jpg",
        "code": "08 · Forgeron et charron",
        "fileName": "S08-08-forgeron-charron-oradour-ajustant-roue-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgeron et charron d'Oradour ajustant une roue en bois cerclée (1938)",
        "labelEn": "Forgeron et charron d'Oradour ajustant une roue en bois cerclée (1938)"
      },
      {
        "driveId": "media/sujets/S-08/S08-09-rails-tramway-colonnes-aeriennes-conserv.jpg",
        "r2Url": "media/sujets/S-08/S08-09-rails-tramway-colonnes-aeriennes-conserv.jpg",
        "code": "09 · Rails du tramway",
        "fileName": "S08-09-rails-tramway-colonnes-aeriennes-conserv.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rails du tramway et colonnes aeriennes conserves dans le silence du village",
        "labelEn": "Rails du tramway et colonnes aeriennes conserves dans le silence du village"
      },
      {
        "driveId": "media/sujets/S-08/S08-10-rue-principale-granit-bourg-limousin-mat.jpg",
        "r2Url": "media/sujets/S-08/S08-10-rue-principale-granit-bourg-limousin-mat.jpg",
        "code": "10 · Rue principale",
        "fileName": "S08-10-rue-principale-granit-bourg-limousin-mat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rue principale en granit du bourg limousin un matin de foire en 1938 (1)",
        "labelEn": "Rue principale en granit du bourg limousin un matin de foire en 1938 (1)"
      }
    ],
    "code": "S-08",
    "title": "Oradour-sur-Glane",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Pourquoi conserver les ruines d’un village comme lieu de mémoire ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "France",
    "approach": "Suivre le parcours commémoratif d’Oradour à partir d’archives et de témoignages documentés.",
    "site": "Oradour-sur-Glane, Haute-Vienne, Limousin, France",
    "mapPlan": "Limousin → vallée de la Glane → village martyr d'Oradour préservé",
    "howTo": "Analyse mémorielle : rassemblement sur la place du champ de foire, séparation des hommes dans les granges et des femmes/enfants dans l'église, conservation sanctuarisée",
    "lat": 45.932,
    "lon": 1.032,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [],
    "code": "S-47",
    "title": "Atlantide",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi Platon raconte-t-il l’engloutissement d’une puissance insulaire ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Grèce classique pour les textes de Platon, île située dans le récit",
    "approach": "Distinguer le monde du dialogue et une carte de contexte grecque, puis lire un court passage.",
    "site": "Athènes et détroit de Gibraltar (colonnes d'Héraclès), Grèce / Méditerranée",
    "mapPlan": "Bassin méditerranéen → colonnes d'Héraclès → océan Atlantique mythique",
    "howTo": "Déconstruction textuelle : analyse des anneaux de terre et de mer concentriques décrits dans le Critias comme métaphore politique de la cité idéale vs impérialiste",
    "lat": 35.95,
    "lon": -5.6,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [],
    "code": "S-53",
    "title": "Dédale et Icare",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi le récit fait-il de l’invention de Dédale une épreuve pour Icare ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Crète et mer Égée, cadre mythique",
    "approach": "Illustrer le vol comme scène mythique, puis relier l’itinéraire au relief et aux vents réels.",
    "site": "Cnossos et mer Icarienne, Crète et mer Égée, Grèce",
    "mapPlan": "Crète centrale (Cnossos) → archipel des Cyclades → île d'Icarie et Samos",
    "howTo": "Physique et mythe du vol : fabrication des ailes d'osier, plumes liées au fil et cire, navigation selon le vent égéen et limite thermique d'élévation",
    "lat": 37.6,
    "lon": 26.15,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [],
    "code": "S-48",
    "title": "Douze travaux d’Héraclès",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi les travaux d’Héraclès sont-ils racontés comme une épreuve de réparation ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Grèce et espaces du récit, traditions antiques",
    "approach": "Associer une sélection de travaux à des objets figurés, puis comparer les variantes.",
    "site": "Némée, Lerne, Érymanthe et Péloponnèse, Grèce",
    "mapPlan": "Péloponnèse archaïque → plaine d'Argolide → sites des six travaux péloponnésiens",
    "howTo": "Cartographie des épreuves civiques : élimination des monstres sauvages marquant l'assainissement et la pacification de l'espace agricole grec",
    "lat": 37.809,
    "lon": 22.71,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [],
    "code": "S-45",
    "title": "Guerre de Troie",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Que peut éclairer une ville fouillée sur le récit d’une guerre chantée ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Troade, âge du bronze pour le site et tradition grecque ultérieure",
    "approach": "Superposer les couches du site et faire lire un passage de l’épopée.",
    "site": "Hisarlık (Troie), détroit des Dardanelles, Türkiye",
    "mapPlan": "Détroit des Dardanelles → mont Ida → colline d'Hisarlık contrôlant les routes maritimes",
    "howTo": "Confrontation mythe et archéologie : superposition des neuf niveaux de destruction d'Hisarlık (Troie VI/VIIa) face aux passages de l'Iliade",
    "lat": 39.957,
    "lon": 26.239,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [],
    "code": "S-50",
    "title": "Hadès et monde souterrain",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Que révèle le passage vers Hadès sur la façon dont les Grecs imaginaient la mort ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Grèce antique et géographie mythique",
    "approach": "Comparer une scène textuelle, un vase et un rite documenté.",
    "site": "Fleuve Achéron et cap Ténare, Épire et Péloponnèse, Grèce",
    "mapPlan": "Géographie des Enfers grecs : rivières Achéron, Cocyte, Styx → nécromantéion d'Éphyre",
    "howTo": "Schéma du rite funéraire grec : dépôt de l'obole pour le passeur, traversée des eaux souterraines et séparation champs Élysées / Tartare",
    "lat": 39.298,
    "lon": 20.573,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [],
    "code": "S-55",
    "title": "Jason et Toison d’or",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi la Toison conduit-elle les Argonautes jusqu’aux limites de leur monde ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Égée et mer Noire, géographie antique et itinéraire du récit",
    "approach": "Comparer carte des routes maritimes et trajet raconté, avec légendes distinctes.",
    "site": "Iolcos (Thessalie) et Colchide (fleuve Rioni, Géorgie actuelle)",
    "mapPlan": "Mer Égée → détroit du Bosphore → mer Noire méridionale → littoral caucasien de Colchide",
    "howTo": "Décodage d'un mythe métallurgique : tradition colchidienne de piégeage des paillettes d'or des rivières du Caucase dans des toisons de mouton",
    "lat": 42.15,
    "lon": 41.67,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [],
    "code": "S-46",
    "title": "Minotaure et palais de Cnossos",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Qu’est-ce qui a pu nourrir l’association entre palais, taureau et labyrinthe ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Crète, âge du bronze pour le palais et tradition grecque ultérieure",
    "approach": "Comparer le plan de Cnossos, un objet figurant un taureau et un plan imaginaire étiqueté.",
    "site": "Palais de Cnossos, Crète, Grèce",
    "mapPlan": "Mer Égée méridionale → golfe d'Héraklion → colline de Kephala et palais de Cnossos",
    "howTo": "Origine architecturale du labyrinthe : réseau compact de centaines de magasins, cours et couloirs sans axe central du complexe palatial minoen",
    "lat": 35.298,
    "lon": 25.163,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [],
    "code": "S-49",
    "title": "Mont Olympe et dieux grecs",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi la demeure des dieux se conçoit-elle au sommet d’une vraie montagne ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Olympe, Thessalie et Macédoine, et traditions grecques antiques",
    "approach": "Passer d’un relief réel à une scène mythique puis situer un sanctuaire attesté.",
    "site": "Massif du mont Olympe (pic Mytikas), Thessalie / Macédoine, Grèce",
    "mapPlan": "Golfe Thermaïque → contreforts de Litochoro → sanctuaire de Dion au pied de l'Olympe",
    "howTo": "Analyse du sanctuaire naturel : sommet couronné de nuages orageux visible de loin, abritant le culte de Zeus Olympios sans temple sommital",
    "lat": 40.086,
    "lon": 22.358,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [],
    "code": "S-44",
    "title": "Odyssée et voyage d’Ulysse",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi le retour d’Ulysse prend-il la forme d’une succession d’épreuves ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Méditerranée et Ithaque, cadre mythique et poésie grecque archaïque",
    "approach": "Faire alterner épisodes racontés, carte à repères attestés et exercice de navigation par les vents.",
    "site": "Ithaque, détroit de Messine et bassin méditerranéen, Grèce / Italie",
    "mapPlan": "Bassin méditerranéen central → côtes de Sicile et mer Tyrrhénienne → île d'Ithaque",
    "howTo": "Confrontation de navigation antique : vents dominants étésiens, repères côtiers de cabotage et transposition des monstres marins (Scylla et Charybde)",
    "lat": 38.366,
    "lon": 20.718,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-51/S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "r2Url": "media/sujets/S-51/S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "code": "01 · La Pythie",
        "fileName": "S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans l'adyton du temple d'Apollon à Delphes : la Pythie sur le haut trépied de bronze, rameau de laurier et prêtres (Ve s. av. J.-C.)",
        "labelEn": "Dans l'adyton du temple d'Apollon à Delphes : la Pythie sur le haut trépied de bronze, rameau de laurier et prêtres (Ve s. av. J.-C.)"
      },
      {
        "driveId": "media/sujets/S-51/S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "r2Url": "media/sujets/S-51/S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "code": "02 · Maçons grecs ajust.",
        "fileName": "S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maçons grecs ajustant au fil à plomb les blocs courbes sans mortier du grand mur polygonal parasismique de Delphes (VIe s. av. J.-C.)",
        "labelEn": "Maçons grecs ajustant au fil à plomb les blocs courbes sans mortier du grand mur polygonal parasismique de Delphes (VIe s. av. J.-C.)"
      },
      {
        "driveId": "media/sujets/S-51/S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "r2Url": "media/sujets/S-51/S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "code": "03 · Savoir-faire techn.",
        "fileName": "S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Sanctuaire et Oracle de Delphes : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-51/S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "r2Url": "media/sujets/S-51/S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "code": "04 · Transport des maté.",
        "fileName": "S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Sanctuaire et Oracle de Delphes : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-51/S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "r2Url": "media/sujets/S-51/S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "code": "05 · ★ Vue plongeante",
        "fileName": "S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue plongeante à hauteur d'yeux depuis les gradins calcaires du théâtre de Delphes sur le temple d'Apollon en couleurs",
        "labelEn": "Vue plongeante à hauteur d'yeux depuis les gradins calcaires du théâtre de Delphes sur le temple d'Apollon en couleurs"
      },
      {
        "driveId": "media/sujets/S-51/S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "r2Url": "media/sujets/S-51/S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "code": "06 · Lumière de l'aube",
        "fileName": "S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumière de l'aube sur le pronaos dorique du temple d'Apollon et l'autel de Chios au cœur du sanctuaire de Delphes",
        "labelEn": "Lumière de l'aube sur le pronaos dorique du temple d'Apollon et l'autel de Chios au cœur du sanctuaire de Delphes"
      },
      {
        "driveId": "media/sujets/S-51/S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "r2Url": "media/sujets/S-51/S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-51/S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "r2Url": "media/sujets/S-51/S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "code": "08 · Galettes d'orge ma.",
        "fileName": "S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Halte des pèlerins sous les oliviers de Delphes : galettes d'orge maza, fromage de chèvre, figues, miel et amphores",
        "labelEn": "Halte des pèlerins sous les oliviers de Delphes : galettes d'orge maza, fromage de chèvre, figues, miel et amphores"
      },
      {
        "driveId": "media/sujets/S-51/S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "r2Url": "media/sujets/S-51/S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "code": "09 · Vie familiale inte.",
        "fileName": "S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-51/S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "r2Url": "media/sujets/S-51/S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "code": "10 · Vie matérielle, ge.",
        "fileName": "S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      }
    ],
    "code": "S-51",
    "title": "Oracle de Delphes",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Comment un sanctuaire accroché aux falaises abruptes du mont Parnasse est-il devenu l'arbitre spirituel et diplomatique de toute la Méditerranée grecque ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Delphes, Grèce antique",
    "approach": "Du sixième au quatrième siècle avant notre ère, cités rivales, marins et souverains gravissent la Voie Sacrée en lacets de Delphes, considérée comme l'Omphalos, le centre du monde.",
    "site": "Sanctuaire d'Apollon à Delphes, mont Parnasse, Phocide, Grèce",
    "mapPlan": "Golfe de Corinthe → port de Kirrha → gorge de la Pleistos et terrasse sacrée de Delphes",
    "howTo": "Pour stabiliser la pente rocheuse contre les séismes fréquents, les tailleurs de pierre assemblent d'immenses murs de soutènement en blocs polygonaux courbes emboîtés au millimètre sans mortier.",
    "lat": 38.4824,
    "lon": 22.501,
    "linkedPlaceId": "oracle-delphes",
    "baseHearts": 28
  },
  {
    "shots": [],
    "code": "S-54",
    "title": "Perséphone et les saisons",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Comment l’absence de Perséphone donne-t-elle un sens au cycle agricole ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Éleusis et Grèce, tradition antique",
    "approach": "Le tiers de Perséphone. Partir d’une grenade, comparer le tiers de l’année dans l’Hymne à Déméter à la moitié chez Ovide, puis revenir aux vestiges d’Éleusis.",
    "site": "Éleusis",
    "mapPlan": "Situer Éleusis près d’Athènes.",
    "howTo": "Deux cercles de 12 segments pour comparer 4 et 6 mois.",
    "lat": 38.041,
    "lon": 23.538,
    "linkedPlaceId": null,
    "baseHearts": 29
  },
  {
    "shots": [],
    "code": "S-52",
    "title": "Prométhée et le feu",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi le feu apparaît-il à la fois comme un don et une transgression ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Traditions grecques antiques, cadre mythique",
    "approach": "Comparer des versions et montrer les usages matériels du feu par trois objets.",
    "site": "Monts du Caucase et agora d'Athènes, Grèce",
    "mapPlan": "Monde grec antique → limites sauvages du Caucase où le Titan est enchaîné",
    "howTo": "Rôle matériel du feu civilisateur : maîtrise thermique indispensable à la métallurgie du bronze, à la cuisson céramique et aux sacrifices civiques",
    "lat": 43.35,
    "lon": 42.439,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-37/S37-01-pont-fonte-ironbridge-fleuve-severn-1785.jpg",
        "r2Url": "media/sujets/S-37/S37-01-pont-fonte-ironbridge-fleuve-severn-1785.jpg",
        "code": "01 · ★ Pont en fonte",
        "fileName": "S37-01-pont-fonte-ironbridge-fleuve-severn-1785.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pont en fonte d'Ironbridge sur le fleuve Severn (1785)",
        "labelEn": "Pont en fonte d'Ironbridge sur le fleuve Severn (1785)"
      },
      {
        "driveId": "media/sujets/S-37/S37-02-vallee-boisee-severn-veines-houille-1785.jpg",
        "r2Url": "media/sujets/S-37/S37-02-vallee-boisee-severn-veines-houille-1785.jpg",
        "code": "02 · Vallee boisee",
        "fileName": "S37-02-vallee-boisee-severn-veines-houille-1785.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vallee boisee de la Severn et veines de houille (1785)",
        "labelEn": "Vallee boisee de la Severn et veines de houille (1785)"
      },
      {
        "driveId": "media/sujets/S-37/S37-03-mineurs-shropshire-pic-chandelle-suif.jpg",
        "r2Url": "media/sujets/S-37/S37-03-mineurs-shropshire-pic-chandelle-suif.jpg",
        "code": "03 · Mineurs du Shropsh.",
        "fileName": "S37-03-mineurs-shropshire-pic-chandelle-suif.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs du Shropshire avec pic et chandelle de suif",
        "labelEn": "Mineurs du Shropshire avec pic et chandelle de suif"
      },
      {
        "driveId": "media/sujets/S-37/S37-04-abattage-charbon-galerie-etayee-chene.jpg",
        "r2Url": "media/sujets/S-37/S37-04-abattage-charbon-galerie-etayee-chene.jpg",
        "code": "04 · Abattage du charbon",
        "fileName": "S37-04-abattage-charbon-galerie-etayee-chene.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Abattage du charbon dans une galerie etayee de chene",
        "labelEn": "Abattage du charbon dans une galerie etayee de chene"
      },
      {
        "driveId": "media/sujets/S-37/S37-05-machine-vapeur-balancier-pompant-eau-pui.jpg",
        "r2Url": "media/sujets/S-37/S37-05-machine-vapeur-balancier-pompant-eau-pui.jpg",
        "code": "05 · Machine a vapeur",
        "fileName": "S37-05-machine-vapeur-balancier-pompant-eau-pui.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Machine a vapeur a balancier pompant l'eau du puits",
        "labelEn": "Machine a vapeur a balancier pompant l'eau du puits"
      },
      {
        "driveId": "media/sujets/S-37/S37-06-meules-carbonisation-transformant-houill.jpg",
        "r2Url": "media/sujets/S-37/S37-06-meules-carbonisation-transformant-houill.jpg",
        "code": "06 · Meules de carbonis.",
        "fileName": "S37-06-meules-carbonisation-transformant-houill.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Meules de carbonisation transformant la houille en coke",
        "labelEn": "Meules de carbonisation transformant la houille en coke"
      },
      {
        "driveId": "media/sujets/S-37/S37-07-haut-fourneau-brique-abraham-darby-coule.jpg",
        "r2Url": "media/sujets/S-37/S37-07-haut-fourneau-brique-abraham-darby-coule.jpg",
        "code": "07 · Haut-fourneau en b.",
        "fileName": "S37-07-haut-fourneau-brique-abraham-darby-coule.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Haut-fourneau en brique d'Abraham Darby en coulee",
        "labelEn": "Haut-fourneau en brique d'Abraham Darby en coulee"
      },
      {
        "driveId": "media/sujets/S-37/S37-08-wagonnets-rails-fonte-tires-chevaux.jpg",
        "r2Url": "media/sujets/S-37/S37-08-wagonnets-rails-fonte-tires-chevaux.jpg",
        "code": "08 · Wagonnets sur rails",
        "fileName": "S37-08-wagonnets-rails-fonte-tires-chevaux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Wagonnets sur rails en fonte tires par des chevaux",
        "labelEn": "Wagonnets sur rails en fonte tires par des chevaux"
      },
      {
        "driveId": "media/sujets/S-37/S37-09-barges-bois-chargeant-houille-fonte-seve.jpg",
        "r2Url": "media/sujets/S-37/S37-09-barges-bois-chargeant-houille-fonte-seve.jpg",
        "code": "09 · Barges en bois",
        "fileName": "S37-09-barges-bois-chargeant-houille-fonte-seve.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Barges en bois chargeant houille et fonte sur la Severn",
        "labelEn": "Barges en bois chargeant houille et fonte sur la Severn"
      },
      {
        "driveId": "media/sujets/S-37/S37-10-maisons-ouvrieres-brique-rouge-coalbrook.jpg",
        "r2Url": "media/sujets/S-37/S37-10-maisons-ouvrieres-brique-rouge-coalbrook.jpg",
        "code": "10 · Maisons ouvrieres",
        "fileName": "S37-10-maisons-ouvrieres-brique-rouge-coalbrook.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maisons ouvrieres en brique rouge de Coalbrookdale",
        "labelEn": "Maisons ouvrieres en brique rouge de Coalbrookdale"
      }
    ],
    "code": "S-37",
    "title": "Charbon et industrialisation",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Pourquoi la proximité des gisements a-t-elle compté dans l’essor des usines ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Grande-Bretagne, XVIIIe–XIXe siècles",
    "approach": "Relier mine, canal et usine sur une carte, puis comparer l’énergie du charbon et du bois.",
    "site": "Pontcysyllte et vallée de Coalbrookdale, Pays de Galles / Shropshire, Royaume-Uni",
    "mapPlan": "Midlands britanniques → gisements houillers du Shropshire → canaux d'exportation vers Liverpool",
    "howTo": "Économie énergétique du charbon : extraction souterraine par puits cuvelés, transport par chalands de canal et combustion dans les hauts fourneaux",
    "lat": 52.637,
    "lon": -2.492,
    "linkedPlaceId": null,
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-40/S40-01-port-calicut-kerala-1500-boutres-voile.jpg",
        "r2Url": "media/sujets/S-40/S40-01-port-calicut-kerala-1500-boutres-voile.jpg",
        "code": "01 · ★ Boutres a voile",
        "fileName": "S40-01-port-calicut-kerala-1500-boutres-voile.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Port de Calicut au Kerala vers 1500 : boutres a voile latine et cocotiers",
        "labelEn": "Port de Calicut au Kerala vers 1500 : boutres a voile latine et cocotiers"
      },
      {
        "driveId": "media/sujets/S-40/S40-02-marchand-epices-malabar-navigateur-exami.jpg",
        "r2Url": "media/sujets/S-40/S40-02-marchand-epices-malabar-navigateur-exami.jpg",
        "code": "02 · Marchand d'epices.",
        "fileName": "S40-02-marchand-epices-malabar-navigateur-exami.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marchand d'epices malabar et navigateur examinant poivre et cannelle",
        "labelEn": "Marchand d'epices malabar et navigateur examinant poivre et cannelle"
      },
      {
        "driveId": "media/sujets/S-40/S40-03-cueillette-grappes-poivre-vert-lianes-ja.jpg",
        "r2Url": "media/sujets/S-40/S40-03-cueillette-grappes-poivre-vert-lianes-ja.jpg",
        "code": "03 · Cueillette des gra.",
        "fileName": "S40-03-cueillette-grappes-poivre-vert-lianes-ja.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cueillette des grappes de poivre vert sur les lianes dans un jardin du Kerala",
        "labelEn": "Cueillette des grappes de poivre vert sur les lianes dans un jardin du Kerala"
      },
      {
        "driveId": "media/sujets/S-40/S40-04-sechage-soleil-grains-poivre-noir-clous.jpg",
        "r2Url": "media/sujets/S-40/S40-04-sechage-soleil-grains-poivre-noir-clous.jpg",
        "code": "04 · Sechage au soleil",
        "fileName": "S40-04-sechage-soleil-grains-poivre-noir-clous.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sechage au soleil des grains de poivre noir et clous de girofle sur nattes",
        "labelEn": "Sechage au soleil des grains de poivre noir et clous de girofle sur nattes"
      },
      {
        "driveId": "media/sujets/S-40/S40-05-boutre-cousu-fibre-coco-chargeant-balles.jpg",
        "r2Url": "media/sujets/S-40/S40-05-boutre-cousu-fibre-coco-chargeant-balles.jpg",
        "code": "05 · Boutre cousu",
        "fileName": "S40-05-boutre-cousu-fibre-coco-chargeant-balles.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boutre cousu en fibre de coco chargeant des balles d'epices et jarres",
        "labelEn": "Boutre cousu en fibre de coco chargeant des balles d'epices et jarres"
      },
      {
        "driveId": "media/sujets/S-40/S40-06-pesee-fleau-bronze-muscade-girofle-ginge.jpg",
        "r2Url": "media/sujets/S-40/S40-06-pesee-fleau-bronze-muscade-girofle-ginge.jpg",
        "code": "06 · Pesee au fleau",
        "fileName": "S40-06-pesee-fleau-bronze-muscade-girofle-ginge.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pesee au fleau de bronze de la muscade, du girofle et du gingembre",
        "labelEn": "Pesee au fleau de bronze de la muscade, du girofle et du gingembre"
      },
      {
        "driveId": "media/sujets/S-40/S40-07-convoi-chameaux-repos-acheminant-balles.jpg",
        "r2Url": "media/sujets/S-40/S40-07-convoi-chameaux-repos-acheminant-balles.jpg",
        "code": "07 · Convoi de chameaux",
        "fileName": "S40-07-convoi-chameaux-repos-acheminant-balles.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Convoi de chameaux au repos acheminant les balles d'epices vers la Mediterranee",
        "labelEn": "Convoi de chameaux au repos acheminant les balles d'epices vers la Mediterranee"
      },
      {
        "driveId": "media/sujets/S-40/S40-08-quai-pierre-venise-1500-controle-sacs.jpg",
        "r2Url": "media/sujets/S-40/S40-08-quai-pierre-venise-1500-controle-sacs.jpg",
        "code": "08 · Controle des sacs",
        "fileName": "S40-08-quai-pierre-venise-1500-controle-sacs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quai en pierre de Venise vers 1500 : controle des sacs de poivre d'Orient",
        "labelEn": "Quai en pierre de Venise vers 1500 : controle des sacs de poivre d'Orient"
      },
      {
        "driveId": "media/sujets/S-40/S40-09-apothicaire-europeen-broyant-cannelle-cl.jpg",
        "r2Url": "media/sujets/S-40/S40-09-apothicaire-europeen-broyant-cannelle-cl.jpg",
        "code": "09 · Apothicaire europe.",
        "fileName": "S40-09-apothicaire-europeen-broyant-cannelle-cl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Apothicaire europeen broyant cannelle et clou de girofle au mortier de bronze",
        "labelEn": "Apothicaire europeen broyant cannelle et clou de girofle au mortier de bronze"
      },
      {
        "driveId": "media/sujets/S-40/S40-10-echantillons-historiques-epices-table-bo.jpg",
        "r2Url": "media/sujets/S-40/S40-10-echantillons-historiques-epices-table-bo.jpg",
        "code": "10 · Muscade, poivre, c.",
        "fileName": "S40-10-echantillons-historiques-epices-table-bo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Echantillons historiques d'epices sur table de bois : muscade, poivre, cannelle",
        "labelEn": "Echantillons historiques d'epices sur table de bois : muscade, poivre, cannelle"
      }
    ],
    "code": "S-40",
    "title": "Commerce des épices",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Pourquoi les épices prenaient-elles autant de valeur entre producteur et acheteur ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Océan Indien et Europe, Moyen Âge tardif et époque moderne",
    "approach": "Suivre le poivre à travers ports, intermédiaires et cartes saisonnières.",
    "site": "Calicut (Kozhikode) et îles Banda (Moluques), Inde / Indonésie",
    "mapPlan": "Océan Indien → détroit de Malacca → îles Moluques de la muscade → côte de Malabar",
    "howTo": "Logistique maritime des moussons : navigation rythmée par l'inversion semestrielle des vents et séchage des baies de poivre avant arrimage étanche",
    "lat": -4.525,
    "lon": 129.898,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-35/S35-01-lingots-peau-boeuf-outils-etabli.jpg",
        "r2Url": "media/sujets/S-35/S35-01-lingots-peau-boeuf-outils-etabli.jpg",
        "code": "01 · Lingots peau",
        "fileName": "S35-01-lingots-peau-boeuf-outils-etabli.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lingots peau de boeuf et outils sur l'etabli",
        "labelEn": "Lingots peau de boeuf et outils sur l'etabli"
      },
      {
        "driveId": "media/sujets/S-35/S35-02-navire-cananeen-cedre-crique.jpg",
        "r2Url": "media/sujets/S-35/S35-02-navire-cananeen-cedre-crique.jpg",
        "code": "02 · ★ Navire cananeen",
        "fileName": "S35-02-navire-cananeen-cedre-crique.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Navire cananeen en cedre dans une crique",
        "labelEn": "Navire cananeen en cedre dans une crique"
      },
      {
        "driveId": "media/sujets/S-35/S35-03-concassage-malachite-verte-pierre-dure.jpg",
        "r2Url": "media/sujets/S-35/S35-03-concassage-malachite-verte-pierre-dure.jpg",
        "code": "03 · Concassage",
        "fileName": "S35-03-concassage-malachite-verte-pierre-dure.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Concassage de la malachite verte sur pierre dure",
        "labelEn": "Concassage de la malachite verte sur pierre dure"
      },
      {
        "driveId": "media/sujets/S-35/S35-04-coulee-bronze-fondu-moule-steatite.jpg",
        "r2Url": "media/sujets/S-35/S35-04-coulee-bronze-fondu-moule-steatite.jpg",
        "code": "04 · Coulee du bronze",
        "fileName": "S35-04-coulee-bronze-fondu-moule-steatite.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coulee du bronze fondu dans un moule en steatite",
        "labelEn": "Coulee du bronze fondu dans un moule en steatite"
      },
      {
        "driveId": "media/sujets/S-35/S35-05-pesee-trebuchet-poids-pierre-hematites.jpg",
        "r2Url": "media/sujets/S-35/S35-05-pesee-trebuchet-poids-pierre-hematites.jpg",
        "code": "05 · Pesee au trebuchet",
        "fileName": "S35-05-pesee-trebuchet-poids-pierre-hematites.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pesee au trebuchet a poids de pierre hematites",
        "labelEn": "Pesee au trebuchet a poids de pierre hematites"
      },
      {
        "driveId": "media/sujets/S-35/S35-06-martelage-trepied-chaudron-bronze.jpg",
        "r2Url": "media/sujets/S-35/S35-06-martelage-trepied-chaudron-bronze.jpg",
        "code": "06 · Martelage d'un tre.",
        "fileName": "S35-06-martelage-trepied-chaudron-bronze.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Martelage d'un trepied et chaudron de bronze",
        "labelEn": "Martelage d'un trepied et chaudron de bronze"
      },
      {
        "driveId": "media/sujets/S-35/S35-07-fondeur-chypriote-devant-lingot-peau-boe.jpg",
        "r2Url": "media/sujets/S-35/S35-07-fondeur-chypriote-devant-lingot-peau-boe.jpg",
        "code": "07 · Fondeur chypriote.",
        "fileName": "S35-07-fondeur-chypriote-devant-lingot-peau-boe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fondeur chypriote devant un lingot peau de boeuf",
        "labelEn": "Fondeur chypriote devant un lingot peau de boeuf"
      },
      {
        "driveId": "media/sujets/S-35/S35-08-soufflets-pot-argile-attisant-creuset.jpg",
        "r2Url": "media/sujets/S-35/S35-08-soufflets-pot-argile-attisant-creuset.jpg",
        "code": "08 · Soufflets a pot",
        "fileName": "S35-08-soufflets-pot-argile-attisant-creuset.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Soufflets a pot en argile attisant le creuset",
        "labelEn": "Soufflets a pot en argile attisant le creuset"
      },
      {
        "driveId": "media/sujets/S-35/S35-09-ouverture-moule-revelant-epee-bronze.jpg",
        "r2Url": "media/sujets/S-35/S35-09-ouverture-moule-revelant-epee-bronze.jpg",
        "code": "09 · Ouverture du moule",
        "fileName": "S35-09-ouverture-moule-revelant-epee-bronze.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ouverture du moule revelant une epee de bronze",
        "labelEn": "Ouverture du moule revelant une epee de bronze"
      },
      {
        "driveId": "media/sujets/S-35/S35-10-lingots-cuivre-amphores-arrimes-cale.jpg",
        "r2Url": "media/sujets/S-35/S35-10-lingots-cuivre-amphores-arrimes-cale.jpg",
        "code": "10 · Lingots de cuivre",
        "fileName": "S35-10-lingots-cuivre-amphores-arrimes-cale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lingots de cuivre et amphores arrimes en cale",
        "labelEn": "Lingots de cuivre et amphores arrimes en cale"
      }
    ],
    "code": "S-35",
    "title": "Cuivre, étain et âge du bronze",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Pourquoi la fabrication du bronze dépendait-elle de longues routes commerciales ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Méditerranée orientale, âge du bronze",
    "approach": "Décomposer un objet en matières premières et cartographier les origines possibles.",
    "site": "Épave d'Uluburun et mines de l'Olympe / Troodos, littoral lycien / Chypre",
    "mapPlan": "Méditerranée orientale → Chypre (lingots de cuivre) et Taurus / Afghanistan (étain) → fonderies",
    "howTo": "Chaîne pyrotechnologique du bronze : fusion à 1 000 °C de 90 % de cuivre et 10 % d'étain, coulée en lingots bœufs (oxhide) et frappe des lames",
    "lat": 36.132,
    "lon": 29.688,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-41/S41-01-artisans-batisseurs-uvre-glace-naturelle.jpg",
        "r2Url": "media/sujets/S-41/S41-01-artisans-batisseurs-uvre-glace-naturelle.jpg",
        "code": "01 · Artisans et bâtiss.",
        "fileName": "S41-01-artisans-batisseurs-uvre-glace-naturelle.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Glace naturelle selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Glace naturelle selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-41/S41-02-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/S-41/S41-02-acheminement-materiaux-moyens-transport.jpg",
        "code": "02 · Acheminement des m.",
        "fileName": "S41-02-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Glace naturelle",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Glace naturelle"
      },
      {
        "driveId": "media/sujets/S-41/S41-03-mains-artisans-outillage-authentique-mat.jpg",
        "r2Url": "media/sujets/S-41/S41-03-mains-artisans-outillage-authentique-mat.jpg",
        "code": "03 · Mains d'artisans.",
        "fileName": "S41-03-mains-artisans-outillage-authentique-mat.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mains d'artisans, outillage authentique et matière première de Glace naturelle",
        "labelEn": "Mains d'artisans, outillage authentique et matière première de Glace naturelle"
      },
      {
        "driveId": "media/sujets/S-41/S41-04-coupe-glace-nathaniel-wyeth-tire-deux.jpg",
        "r2Url": "media/sujets/S-41/S41-04-coupe-glace-nathaniel-wyeth-tire-deux.jpg",
        "code": "04 · ★ Coupe-glace de N.",
        "fileName": "S41-04-coupe-glace-nathaniel-wyeth-tire-deux.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe-glace de Nathaniel Wyeth tiré par deux chevaux sur l'étang gelé de Fresh Pond (v. 1845)",
        "labelEn": "Coupe-glace de Nathaniel Wyeth tiré par deux chevaux sur l'étang gelé de Fresh Pond (v. 1845)"
      },
      {
        "driveId": "media/sujets/S-41/S41-05-hauteur-yeux-habitant-decouvrant-glace-n.jpg",
        "r2Url": "media/sujets/S-41/S41-05-hauteur-yeux-habitant-decouvrant-glace-n.jpg",
        "code": "05 · Glace naturelle",
        "fileName": "S41-05-hauteur-yeux-habitant-decouvrant-glace-n.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Glace naturelle en pleine vie (Nouvelle-Angleterre et marchés d’exportation, XIXe siècle)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Glace naturelle en pleine vie (Nouvelle-Angleterre et marchés d’exportation, XIXe siècle)"
      },
      {
        "driveId": "media/sujets/S-41/S41-06-sciage-main-flottage-blocs-glace-rampe.jpg",
        "r2Url": "media/sujets/S-41/S41-06-sciage-main-flottage-blocs-glace-rampe.jpg",
        "code": "06 · Sciage à main",
        "fileName": "S41-06-sciage-main-flottage-blocs-glace-rampe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sciage à main et flottage des blocs de glace vers la rampe en bois d'une glacière (v. 1845)",
        "labelEn": "Sciage à main et flottage des blocs de glace vers la rampe en bois d'une glacière (v. 1845)"
      },
      {
        "driveId": "media/sujets/S-41/S41-07-empilage-blocs-pince-fer-isolation-sciur.jpg",
        "r2Url": "media/sujets/S-41/S41-07-empilage-blocs-pince-fer-isolation-sciur.jpg",
        "code": "07 · Empilage des blocs",
        "fileName": "S41-07-empilage-blocs-pince-fer-isolation-sciur.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Empilage des blocs à la pince de fer et isolation à la sciure de pin à Charlestown (v. 1845)",
        "labelEn": "Empilage des blocs à la pince de fer et isolation à la sciure de pin à Charlestown (v. 1845)"
      },
      {
        "driveId": "media/sujets/S-41/S41-08-chargement-blocs-glace-isoles-sciure-cal.jpg",
        "r2Url": "media/sujets/S-41/S41-08-chargement-blocs-glace-isoles-sciure-cal.jpg",
        "code": "08 · Chargement des blo.",
        "fileName": "S41-08-chargement-blocs-glace-isoles-sciure-cal.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chargement des blocs de glace isolés de sciure dans la cale d'un brick marchand à Boston (v. 1845)",
        "labelEn": "Chargement des blocs de glace isolés de sciure dans la cale d'un brick marchand à Boston (v. 1845)"
      },
      {
        "driveId": "media/sujets/S-41/S41-09-debarquement-glace-nouvelle-angleterre-e.jpg",
        "r2Url": "media/sujets/S-41/S41-09-debarquement-glace-nouvelle-angleterre-e.jpg",
        "code": "09 · Débarquement",
        "fileName": "S41-09-debarquement-glace-nouvelle-angleterre-e.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Débarquement de la glace de Nouvelle-Angleterre vers l'entrepôt Tudor d'un port tropical (v. 1845)",
        "labelEn": "Débarquement de la glace de Nouvelle-Angleterre vers l'entrepôt Tudor d'un port tropical (v. 1845)"
      },
      {
        "driveId": "media/sujets/S-41/S41-10-generations-reunies-glace-naturelle-aine.jpg",
        "r2Url": "media/sujets/S-41/S41-10-generations-reunies-glace-naturelle-aine.jpg",
        "code": "10 · Aîné, mère enceint.",
        "fileName": "S41-10-generations-reunies-glace-naturelle-aine.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Glace naturelle : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Glace naturelle : aîné, mère enceinte, bébé emmailloté et enfants"
      }
    ],
    "code": "S-41",
    "title": "Glace naturelle",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment de la glace pouvait-elle traverser les tropiques avant la réfrigération mécanique ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Nouvelle-Angleterre et marchés d’exportation, XIXe siècle",
    "approach": "Coupe d’une glacière et suivi d’un chargement depuis le lac jusqu’au client.",
    "site": "Boston et étang de Walden, Massachusetts, États-Unis",
    "mapPlan": "Nouvelle-Angleterre → routes transatlantiques et Caraïbes → La Havane, Calcutta et Rio",
    "howTo": "Chaîne logistique du froid préindustriel : sciage au cheval de blocs de lac réguliers, stockage sous double paroi isolée de sciure et transport maritime à moins de 8 % de perte",
    "lat": 42.439,
    "lon": -71.34,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-39/S39-01-iles-rocheuses-chincha-couvertes-epaisse.jpg",
        "r2Url": "media/sujets/S-39/S39-01-iles-rocheuses-chincha-couvertes-epaisse.jpg",
        "code": "01 · ★ Iles rocheuses C.",
        "fileName": "S39-01-iles-rocheuses-chincha-couvertes-epaisse.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Iles rocheuses Chincha couvertes d'epaisses strates blanches de guano (1860)",
        "labelEn": "Iles rocheuses Chincha couvertes d'epaisses strates blanches de guano (1860)"
      },
      {
        "driveId": "media/sujets/S-39/S39-02-contremaitre-ouvriers-pics-pelles-terras.jpg",
        "r2Url": "media/sujets/S-39/S39-02-contremaitre-ouvriers-pics-pelles-terras.jpg",
        "code": "02 · Contremaitre et ou.",
        "fileName": "S39-02-contremaitre-ouvriers-pics-pelles-terras.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Contremaitre et ouvriers avec pics et pelles sur la terrasse blanche",
        "labelEn": "Contremaitre et ouvriers avec pics et pelles sur la terrasse blanche"
      },
      {
        "driveId": "media/sujets/S-39/S39-03-abattage-pioche-couches-compactes-guano.jpg",
        "r2Url": "media/sujets/S-39/S39-03-abattage-pioche-couches-compactes-guano.jpg",
        "code": "03 · Abattage",
        "fileName": "S39-03-abattage-pioche-couches-compactes-guano.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Abattage a la pioche des couches compactes de guano sec au soleil",
        "labelEn": "Abattage a la pioche des couches compactes de guano sec au soleil"
      },
      {
        "driveId": "media/sujets/S-39/S39-04-brouettes-bois-acheminant-guano-crete-fa.jpg",
        "r2Url": "media/sujets/S-39/S39-04-brouettes-bois-acheminant-guano-crete-fa.jpg",
        "code": "04 · Brouettes en bois",
        "fileName": "S39-04-brouettes-bois-acheminant-guano-crete-fa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Brouettes en bois acheminant le guano vers la crete de la falaise",
        "labelEn": "Brouettes en bois acheminant le guano vers la crete de la falaise"
      },
      {
        "driveId": "media/sujets/S-39/S39-05-longues-manches-toile-mangueras-deversan.jpg",
        "r2Url": "media/sujets/S-39/S39-05-longues-manches-toile-mangueras-deversan.jpg",
        "code": "05 · Longues manches",
        "fileName": "S39-05-longues-manches-toile-mangueras-deversan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Longues manches en toile mangueras deversant le guano vers les chaloupes",
        "labelEn": "Longues manches en toile mangueras deversant le guano vers les chaloupes"
      },
      {
        "driveId": "media/sujets/S-39/S39-06-flotte-voiliers-trois-mats-clippers-moui.jpg",
        "r2Url": "media/sujets/S-39/S39-06-flotte-voiliers-trois-mats-clippers-moui.jpg",
        "code": "06 · Flotte de voiliers",
        "fileName": "S39-06-flotte-voiliers-trois-mats-clippers-moui.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flotte de voiliers trois-mats clippers au mouillage devant les iles Chincha",
        "labelEn": "Flotte de voiliers trois-mats clippers au mouillage devant les iles Chincha"
      },
      {
        "driveId": "media/sujets/S-39/S39-07-mise-sacs-jute-pesee-engrais-quai.jpg",
        "r2Url": "media/sujets/S-39/S39-07-mise-sacs-jute-pesee-engrais-quai.jpg",
        "code": "07 · Mise en sacs",
        "fileName": "S39-07-mise-sacs-jute-pesee-engrais-quai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mise en sacs de jute et pesee de l'engrais sur le quai en pierre de Callao",
        "labelEn": "Mise en sacs de jute et pesee de l'engrais sur le quai en pierre de Callao"
      },
      {
        "driveId": "media/sujets/S-39/S39-08-dechargement-sacs-guano-peruvien-port-ag.jpg",
        "r2Url": "media/sujets/S-39/S39-08-dechargement-sacs-guano-peruvien-port-ag.jpg",
        "code": "08 · Dechargement des s.",
        "fileName": "S39-08-dechargement-sacs-guano-peruvien-port-ag.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dechargement des sacs de guano peruvien dans un port agricole europeen (1865)",
        "labelEn": "Dechargement des sacs de guano peruvien dans un port agricole europeen (1865)"
      },
      {
        "driveId": "media/sujets/S-39/S39-09-paysan-xixe-siecle-epandant-guano-main.jpg",
        "r2Url": "media/sujets/S-39/S39-09-paysan-xixe-siecle-epandant-guano-main.jpg",
        "code": "09 · Paysan du XIXe",
        "fileName": "S39-09-paysan-xixe-siecle-epandant-guano-main.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paysan du XIXe siecle epandant le guano a la main sur un champ de ble",
        "labelEn": "Paysan du XIXe siecle epandant le guano a la main sur un champ de ble"
      },
      {
        "driveId": "media/sujets/S-39/S39-10-oiseaux-marins-cormorans-guanay-falaises.jpg",
        "r2Url": "media/sujets/S-39/S39-10-oiseaux-marins-cormorans-guanay-falaises.jpg",
        "code": "10 · Oiseaux marins cor.",
        "fileName": "S39-10-oiseaux-marins-cormorans-guanay-falaises.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Oiseaux marins cormorans guanay sur les falaises des iles Chincha a l'aube",
        "labelEn": "Oiseaux marins cormorans guanay sur les falaises des iles Chincha a l'aube"
      }
    ],
    "code": "S-39",
    "title": "Guano du Pérou",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment des déjections d’oiseaux sont-elles devenues un enjeu mondial ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Îles Chincha et ports péruviens, XIXe siècle",
    "approach": "Suivre un chargement du littoral au champ et comparer son apport fertilisant.",
    "site": "Îles Chincha, au large de Pisco, Pérou",
    "mapPlan": "Océan Pacifique sud → courant de Humboldt → archipel désertique des îles Chincha",
    "howTo": "Cycle écologique et minier : accumulation millénaire de fientes d'oiseaux marins due à l'absence de pluie, extraction manuelle à la pioche et chargement en vrac",
    "lat": -13.638,
    "lon": -76.403,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-42/S42-01-barque-faisceaux-roseaux-lies-bitume-tra.jpg",
        "r2Url": "media/sujets/S-42/S42-01-barque-faisceaux-roseaux-lies-bitume-tra.jpg",
        "code": "01 · Barque en faisceaux",
        "fileName": "S42-01-barque-faisceaux-roseaux-lies-bitume-tra.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Barque en faisceaux de roseaux lies au bitume transportant des sacs de grain",
        "labelEn": "Barque en faisceaux de roseaux lies au bitume transportant des sacs de grain"
      },
      {
        "driveId": "media/sujets/S-42/S42-02-vue-ensemble-damier-champs-orge-verts.jpg",
        "r2Url": "media/sujets/S-42/S42-02-vue-ensemble-damier-champs-orge-verts.jpg",
        "code": "02 · ★ Vue d'ensemble",
        "fileName": "S42-02-vue-ensemble-damier-champs-orge-verts.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble du damier de champs d'orge verts irrigues dans la plaine aride",
        "labelEn": "Vue d'ensemble du damier de champs d'orge verts irrigues dans la plaine aride"
      },
      {
        "driveId": "media/sujets/S-42/S42-03-plaine-alluviale-euphrate-sud-sumer-cana.jpg",
        "r2Url": "media/sujets/S-42/S42-03-plaine-alluviale-euphrate-sud-sumer-cana.jpg",
        "code": "03 · Canal bordé",
        "fileName": "S42-03-plaine-alluviale-euphrate-sud-sumer-cana.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Plaine alluviale de l'Euphrate au sud de Sumer : canal bordé de palmiers-dattiers",
        "labelEn": "Plaine alluviale de l'Euphrate au sud de Sumer : canal bordé de palmiers-dattiers"
      },
      {
        "driveId": "media/sujets/S-42/S42-04-intendant-sumerien-tunique-laine-tenant.jpg",
        "r2Url": "media/sujets/S-42/S42-04-intendant-sumerien-tunique-laine-tenant.jpg",
        "code": "04 · Intendant sumerien",
        "fileName": "S42-04-intendant-sumerien-tunique-laine-tenant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Intendant sumerien en tunique de laine tenant une tablette de corvee hydraulique",
        "labelEn": "Intendant sumerien en tunique de laine tenant une tablette de corvee hydraulique"
      },
      {
        "driveId": "media/sujets/S-42/S42-05-curage-collectif-limon-canal-irrigation.jpg",
        "r2Url": "media/sujets/S-42/S42-05-curage-collectif-limon-canal-irrigation.jpg",
        "code": "05 · Curage collectif",
        "fileName": "S42-05-curage-collectif-limon-canal-irrigation.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Curage collectif du limon d'un canal d'irrigation avec houes de bois et paniers",
        "labelEn": "Curage collectif du limon d'un canal d'irrigation avec houes de bois et paniers"
      },
      {
        "driveId": "media/sujets/S-42/S42-06-vanne-repartition-maconnee-briques-cuite.jpg",
        "r2Url": "media/sujets/S-42/S42-06-vanne-repartition-maconnee-briques-cuite.jpg",
        "code": "06 · Vanne de repartiti.",
        "fileName": "S42-06-vanne-repartition-maconnee-briques-cuite.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vanne de repartition maconnee en briques cuites bitumees et nattes de roseaux",
        "labelEn": "Vanne de repartition maconnee en briques cuites bitumees et nattes de roseaux"
      },
      {
        "driveId": "media/sujets/S-42/S42-07-puisage-eau-balancier-chadouf-contrepoid.jpg",
        "r2Url": "media/sujets/S-42/S42-07-puisage-eau-balancier-chadouf-contrepoid.jpg",
        "code": "07 · Puisage de l'eau",
        "fileName": "S42-07-puisage-eau-balancier-chadouf-contrepoid.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Puisage de l'eau au balancier chadouf a contrepoids d'argile vers un jardin",
        "labelEn": "Puisage de l'eau au balancier chadouf a contrepoids d'argile vers un jardin"
      },
      {
        "driveId": "media/sujets/S-42/S42-08-ensemencement-sillons-araire-semoir-sume.jpg",
        "r2Url": "media/sujets/S-42/S42-08-ensemencement-sillons-araire-semoir-sume.jpg",
        "code": "08 · Ensemencement des.",
        "fileName": "S42-08-ensemencement-sillons-araire-semoir-sume.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ensemencement des sillons a l'araire-semoir sumerien en bois tire par deux boeufs",
        "labelEn": "Ensemencement des sillons a l'araire-semoir sumerien en bois tire par deux boeufs"
      },
      {
        "driveId": "media/sujets/S-42/S42-09-moisson-orge-faucille-argile-cuite-silex.jpg",
        "r2Url": "media/sujets/S-42/S42-09-moisson-orge-faucille-argile-cuite-silex.jpg",
        "code": "09 · Moisson de l'orge",
        "fileName": "S42-09-moisson-orge-faucille-argile-cuite-silex.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moisson de l'orge a la faucille d'argile cuite et silex le long de la digue",
        "labelEn": "Moisson de l'orge a la faucille d'argile cuite et silex le long de la digue"
      },
      {
        "driveId": "media/sujets/S-42/S42-10-reflets-soir-reseau-canaux-ziggourat-bri.jpg",
        "r2Url": "media/sujets/S-42/S42-10-reflets-soir-reseau-canaux-ziggourat-bri.jpg",
        "code": "10 · Reflets du soir",
        "fileName": "S42-10-reflets-soir-reseau-canaux-ziggourat-bri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reflets du soir sur le reseau de canaux et une ziggourat de brique crue au loin",
        "labelEn": "Reflets du soir sur le reseau de canaux et une ziggourat de brique crue au loin"
      }
    ],
    "code": "S-42",
    "title": "Irrigation en Mésopotamie",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment partager l’eau entre villages et champs au fil des saisons ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Sud mésopotamien, IIIe–IIe millénaires av. n. è.",
    "approach": "Maquette de canaux et carte du calendrier agricole, avec comparaison des surfaces irriguées.",
    "site": "Girsu (Tello) et Lagash, basse Mésopotamie, Irak",
    "mapPlan": "Plaine alluviale entre Tigre et Euphrate → réseau de canaux de Lagash et Girsu",
    "howTo": "Gestion hydraulique alluviale : élévation de digues de terre, canaux d'amenée par gravité, vannages de régulation et lessivage du sel des sols arables",
    "lat": 31.564,
    "lon": 46.176,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-34/S34-01-futaie-chenes-centenaires-troncais-1765.jpg",
        "r2Url": "media/sujets/S-34/S34-01-futaie-chenes-centenaires-troncais-1765.jpg",
        "code": "01 · ★ Futaie de chenes",
        "fileName": "S34-01-futaie-chenes-centenaires-troncais-1765.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Futaie de chenes centenaires de Troncais (1765)",
        "labelEn": "Futaie de chenes centenaires de Troncais (1765)"
      },
      {
        "driveId": "media/sujets/S-34/S34-02-cables-chanvre-commis-corderie-royale.jpg",
        "r2Url": "media/sujets/S-34/S34-02-cables-chanvre-commis-corderie-royale.jpg",
        "code": "02 · Cables de chanvre",
        "fileName": "S34-02-cables-chanvre-commis-corderie-royale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cables de chanvre commis a la Corderie Royale",
        "labelEn": "Cables de chanvre commis a la Corderie Royale"
      },
      {
        "driveId": "media/sujets/S-34/S34-03-calfatage-coque-etoupe-brai-chaud.jpg",
        "r2Url": "media/sujets/S-34/S34-03-calfatage-coque-etoupe-brai-chaud.jpg",
        "code": "03 · Calfatage",
        "fileName": "S34-03-calfatage-coque-etoupe-brai-chaud.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Calfatage de la coque a l'etoupe et brai chaud",
        "labelEn": "Calfatage de la coque a l'etoupe et brai chaud"
      },
      {
        "driveId": "media/sujets/S-34/S34-04-vaisseau-trois-mats-bois-quai-pierre.jpg",
        "r2Url": "media/sujets/S-34/S34-04-vaisseau-trois-mats-bois-quai-pierre.jpg",
        "code": "04 · Vaisseau trois-mats",
        "fileName": "S34-04-vaisseau-trois-mats-bois-quai-pierre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vaisseau trois-mats en bois au quai en pierre",
        "labelEn": "Vaisseau trois-mats en bois au quai en pierre"
      },
      {
        "driveId": "media/sujets/S-34/S34-05-forestier-royal-marquant-chene-courbe-ma.jpg",
        "r2Url": "media/sujets/S-34/S34-05-forestier-royal-marquant-chene-courbe-ma.jpg",
        "code": "05 · Forestier royal ma.",
        "fileName": "S34-05-forestier-royal-marquant-chene-courbe-ma.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forestier royal marquant un chene courbe au marteau",
        "labelEn": "Forestier royal marquant un chene courbe au marteau"
      },
      {
        "driveId": "media/sujets/S-34/S34-06-scieurs-long-debitant-poutre-chene.jpg",
        "r2Url": "media/sujets/S-34/S34-06-scieurs-long-debitant-poutre-chene.jpg",
        "code": "06 · Scieurs de long",
        "fileName": "S34-06-scieurs-long-debitant-poutre-chene.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Scieurs de long debitant une poutre de chene",
        "labelEn": "Scieurs de long debitant une poutre de chene"
      },
      {
        "driveId": "media/sujets/S-34/S34-07-outils-marine-herminette-tariere-chevill.jpg",
        "r2Url": "media/sujets/S-34/S34-07-outils-marine-herminette-tariere-chevill.jpg",
        "code": "07 · Outils de marine",
        "fileName": "S34-07-outils-marine-herminette-tariere-chevill.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outils de marine : herminette, tariere, chevilles",
        "labelEn": "Outils de marine : herminette, tariere, chevilles"
      },
      {
        "driveId": "media/sujets/S-34/S34-08-membrures-chene-vaisseau-cale-seche.jpg",
        "r2Url": "media/sujets/S-34/S34-08-membrures-chene-vaisseau-cale-seche.jpg",
        "code": "08 · Membrures en chene",
        "fileName": "S34-08-membrures-chene-vaisseau-cale-seche.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Membrures en chene d'un vaisseau en cale seche",
        "labelEn": "Membrures en chene d'un vaisseau en cale seche"
      },
      {
        "driveId": "media/sujets/S-34/S34-09-etuvage-cintrage-bordage-coque.jpg",
        "r2Url": "media/sujets/S-34/S34-09-etuvage-cintrage-bordage-coque.jpg",
        "code": "09 · Etuvage et cintrage",
        "fileName": "S34-09-etuvage-cintrage-bordage-coque.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Etuvage et cintrage d'un bordage sur la coque",
        "labelEn": "Etuvage et cintrage d'un bordage sur la coque"
      },
      {
        "driveId": "media/sujets/S-34/S34-10-trains-bois-chene-flottant-charente.jpg",
        "r2Url": "media/sujets/S-34/S34-10-trains-bois-chene-flottant-charente.jpg",
        "code": "10 · Trains de bois",
        "fileName": "S34-10-trains-bois-chene-flottant-charente.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Trains de bois de chene flottant sur Charente",
        "labelEn": "Trains de bois de chene flottant sur Charente"
      }
    ],
    "code": "S-34",
    "title": "Le bois des grandes flottes",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Combien de forêt fallait-il pour faire flotter un navire ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Europe atlantique, XVIIe–XIXe siècles",
    "approach": "Suivre un chêne de la forêt au chantier et comparer des volumes de bois utilisable.",
    "site": "Forêt de Tronçais et arsenal de Brest, Allier / Finistère, France",
    "mapPlan": "Massif central (chênes de Tronçais) → rivières flottables → arsenaux atlantiques de Brest et Rochefort",
    "howTo": "Chaîne du bois de marine : sélection sous Colbert d'arbres courbés (bois tors) pour les membrures, équarrissage et séchage lent avant chevillage en chêne",
    "lat": 46.65,
    "lon": 2.7,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-36/S36-01-extraction-pince-loupe-incandescente.jpg",
        "r2Url": "media/sujets/S-36/S36-01-extraction-pince-loupe-incandescente.jpg",
        "code": "01 · Extraction",
        "fileName": "S36-01-extraction-pince-loupe-incandescente.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Extraction a la pince de la loupe incandescente",
        "labelEn": "Extraction a la pince de la loupe incandescente"
      },
      {
        "driveId": "media/sujets/S-36/S36-02-atelier-villageois-haches-ciseaux-outils.jpg",
        "r2Url": "media/sujets/S-36/S36-02-atelier-villageois-haches-ciseaux-outils.jpg",
        "code": "02 · ★ Atelier villageo.",
        "fileName": "S36-02-atelier-villageois-haches-ciseaux-outils.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier villageois : haches, ciseaux et outils forges",
        "labelEn": "Atelier villageois : haches, ciseaux et outils forges"
      },
      {
        "driveId": "media/sujets/S-36/S36-03-affleurement-minerai-fer-rouge-anatolie.jpg",
        "r2Url": "media/sujets/S-36/S36-03-affleurement-minerai-fer-rouge-anatolie.jpg",
        "code": "03 · Affleurement de mi.",
        "fileName": "S36-03-affleurement-minerai-fer-rouge-anatolie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Affleurement de minerai de fer rouge en Anatolie",
        "labelEn": "Affleurement de minerai de fer rouge en Anatolie"
      },
      {
        "driveId": "media/sujets/S-36/S36-04-forgeron-devant-bas-fourneau-conique-arg.jpg",
        "r2Url": "media/sujets/S-36/S36-04-forgeron-devant-bas-fourneau-conique-arg.jpg",
        "code": "04 · Forgeron devant",
        "fileName": "S36-04-forgeron-devant-bas-fourneau-conique-arg.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgeron devant un bas-fourneau conique en argile",
        "labelEn": "Forgeron devant un bas-fourneau conique en argile"
      },
      {
        "driveId": "media/sujets/S-36/S36-05-concassage-grillage-minerai-charbon-bois.jpg",
        "r2Url": "media/sujets/S-36/S36-05-concassage-grillage-minerai-charbon-bois.jpg",
        "code": "05 · Concassage et gril.",
        "fileName": "S36-05-concassage-grillage-minerai-charbon-bois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Concassage et grillage du minerai au charbon de bois",
        "labelEn": "Concassage et grillage du minerai au charbon de bois"
      },
      {
        "driveId": "media/sujets/S-36/S36-06-soufflets-peau-chevre-tuyeres-argile.jpg",
        "r2Url": "media/sujets/S-36/S36-06-soufflets-peau-chevre-tuyeres-argile.jpg",
        "code": "06 · Soufflets en peau",
        "fileName": "S36-06-soufflets-peau-chevre-tuyeres-argile.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Soufflets en peau de chevre et tuyeres d'argile",
        "labelEn": "Soufflets en peau de chevre et tuyeres d'argile"
      },
      {
        "driveId": "media/sujets/S-36/S36-07-martelage-loupe-enclume-pierre.jpg",
        "r2Url": "media/sujets/S-36/S36-07-martelage-loupe-enclume-pierre.jpg",
        "code": "07 · Martelage",
        "fileName": "S36-07-martelage-loupe-enclume-pierre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Martelage de la loupe sur enclume de pierre",
        "labelEn": "Martelage de la loupe sur enclume de pierre"
      },
      {
        "driveId": "media/sujets/S-36/S36-08-trempe-soc-araire-faucille-fer.jpg",
        "r2Url": "media/sujets/S-36/S36-08-trempe-soc-araire-faucille-fer.jpg",
        "code": "08 · Trempe d'un soc",
        "fileName": "S36-08-trempe-soc-araire-faucille-fer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Trempe d'un soc d'araire et d'une faucille en fer",
        "labelEn": "Trempe d'un soc d'araire et d'une faucille en fer"
      },
      {
        "driveId": "media/sujets/S-36/S36-09-laboureur-ouvrant-sol-lourd-araire-soc.jpg",
        "r2Url": "media/sujets/S-36/S36-09-laboureur-ouvrant-sol-lourd-araire-soc.jpg",
        "code": "09 · Laboureur ouvrant",
        "fileName": "S36-09-laboureur-ouvrant-sol-lourd-araire-soc.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Laboureur ouvrant un sol lourd avec araire a soc de fer",
        "labelEn": "Laboureur ouvrant un sol lourd avec araire a soc de fer"
      },
      {
        "driveId": "media/sujets/S-36/S36-10-bas-fourneau-argile-refroidi-outils-aube.jpg",
        "r2Url": "media/sujets/S-36/S36-10-bas-fourneau-argile-refroidi-outils-aube.jpg",
        "code": "10 · Bas-fourneau d'arg.",
        "fileName": "S36-10-bas-fourneau-argile-refroidi-outils-aube.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bas-fourneau d'argile refroidi et outils a l'aube",
        "labelEn": "Bas-fourneau d'argile refroidi et outils a l'aube"
      }
    ],
    "code": "S-36",
    "title": "Le fer et les sociétés",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Qu’est-ce qui a favorisé l’adoption du fer malgré les contraintes de sa fabrication ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Anatolie et Méditerranée orientale, transition vers l’âge du fer",
    "approach": "Comparer deux outils, leurs matières premières et leurs chaînes de fabrication.",
    "site": "Région du Pont et plateaux anatoliens, mer Noire, Türkiye",
    "mapPlan": "Caucase méridional et Anatolie → diffusion vers l'Égée et l'Europe centrale",
    "howTo": "Métallurgie réductrice du fer : bas fourneau en argile alimenté au charbon de bois, obtention d'une loupe de fer spongieux (massiau) et martelage pour expulser les scories",
    "lat": 40.8,
    "lon": 38.4,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-33/S33-01-damier-marais-salants-guerande-1750.jpg",
        "r2Url": "media/sujets/S-33/S33-01-damier-marais-salants-guerande-1750.jpg",
        "code": "01 · ★ Damier des marais",
        "fileName": "S33-01-damier-marais-salants-guerande-1750.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Damier des marais salants de Guerande en 1750",
        "labelEn": "Damier des marais salants de Guerande en 1750"
      },
      {
        "driveId": "media/sujets/S-33/S33-02-lissage-diguettes-argile-bleue-oeillets.jpg",
        "r2Url": "media/sujets/S-33/S33-02-lissage-diguettes-argile-bleue-oeillets.jpg",
        "code": "02 · Lissage des diguet.",
        "fileName": "S33-02-lissage-diguettes-argile-bleue-oeillets.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lissage des diguettes d'argile bleue des oeillets",
        "labelEn": "Lissage des diguettes d'argile bleue des oeillets"
      },
      {
        "driveId": "media/sujets/S-33/S33-03-recolte-sel-marin-las-bois-fer.jpg",
        "r2Url": "media/sujets/S-33/S33-03-recolte-sel-marin-las-bois-fer.jpg",
        "code": "03 · Recolte du sel",
        "fileName": "S33-03-recolte-sel-marin-las-bois-fer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Recolte du sel marin au las de bois sans fer",
        "labelEn": "Recolte du sel marin au las de bois sans fer"
      },
      {
        "driveId": "media/sujets/S-33/S33-04-mulons-coniques-sel-blanc-salines.jpg",
        "r2Url": "media/sujets/S-33/S33-04-mulons-coniques-sel-blanc-salines.jpg",
        "code": "04 · Mulons coniques",
        "fileName": "S33-04-mulons-coniques-sel-blanc-salines.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mulons coniques de sel blanc sur les salines",
        "labelEn": "Mulons coniques de sel blanc sur les salines"
      },
      {
        "driveId": "media/sujets/S-33/S33-05-reflets-aube-salines-guerande.jpg",
        "r2Url": "media/sujets/S-33/S33-05-reflets-aube-salines-guerande.jpg",
        "code": "05 · Reflets de l'aube",
        "fileName": "S33-05-reflets-aube-salines-guerande.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reflets de l'aube sur les salines de Guerande",
        "labelEn": "Reflets de l'aube sur les salines de Guerande"
      },
      {
        "driveId": "media/sujets/S-33/S33-06-paludier-breton-tenant-son-long-rateau.jpg",
        "r2Url": "media/sujets/S-33/S33-06-paludier-breton-tenant-son-long-rateau.jpg",
        "code": "06 · Paludier breton te.",
        "fileName": "S33-06-paludier-breton-tenant-son-long-rateau.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paludier breton tenant son long rateau en bois las",
        "labelEn": "Paludier breton tenant son long rateau en bois las"
      },
      {
        "driveId": "media/sujets/S-33/S33-07-portage-sel-paniers-mules-repos.jpg",
        "r2Url": "media/sujets/S-33/S33-07-portage-sel-paniers-mules-repos.jpg",
        "code": "07 · Portage du sel",
        "fileName": "S33-07-portage-sel-paniers-mules-repos.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Portage du sel en paniers vers les mules au repos",
        "labelEn": "Portage du sel en paniers vers les mules au repos"
      },
      {
        "driveId": "media/sujets/S-33/S33-08-pesee-grenier-sel-royal-gabelle.jpg",
        "r2Url": "media/sujets/S-33/S33-08-pesee-grenier-sel-royal-gabelle.jpg",
        "code": "08 · Pesee au Grenier",
        "fileName": "S33-08-pesee-grenier-sel-royal-gabelle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pesee au Grenier a sel royal de la Gabelle",
        "labelEn": "Pesee au Grenier a sel royal de la Gabelle"
      },
      {
        "driveId": "media/sujets/S-33/S33-09-salaison-poissons-tonneaux-chene-port.jpg",
        "r2Url": "media/sujets/S-33/S33-09-salaison-poissons-tonneaux-chene-port.jpg",
        "code": "09 · Salaison des poiss.",
        "fileName": "S33-09-salaison-poissons-tonneaux-chene-port.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salaison des poissons en tonneaux de chene au port",
        "labelEn": "Salaison des poissons en tonneaux de chene au port"
      },
      {
        "driveId": "media/sujets/S-33/S33-10-gabelous-tricorne-inspectant-sacs-1750.jpg",
        "r2Url": "media/sujets/S-33/S33-10-gabelous-tricorne-inspectant-sacs-1750.jpg",
        "code": "10 · Gabelous en tricor.",
        "fileName": "S33-10-gabelous-tricorne-inspectant-sacs-1750.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gabelous en tricorne inspectant des sacs (1750)",
        "labelEn": "Gabelous en tricorne inspectant des sacs (1750)"
      }
    ],
    "code": "S-33",
    "title": "Le sel comme ressource stratégique",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Pourquoi un produit ordinaire pouvait-il financer un État et nourrir la contrebande ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "France, Ancien Régime, avec comparaison à préciser",
    "approach": "Mettre un sac de sel à l’échelle d’un ménage puis montrer les frontières fiscales.",
    "site": "Saline royale d'Arc-et-Senans et marais de Guérande, Doubs / Loire-Atlantique, France",
    "mapPlan": "Frontières fiscales de la France d'Ancien Régime (pays de grande gabelle vs pays rédimés)",
    "howTo": "Évaporation et fiscalité : pompage de la saumure des puits, ébullition dans des poêles en cuivre et perception du monopole royal de la gabelle",
    "lat": 47.033,
    "lon": 5.778,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-32/S32-01-extraction-ciseau-fer-sacs-cuir-galerie.jpg",
        "r2Url": "media/sujets/S-32/S32-01-extraction-ciseau-fer-sacs-cuir-galerie.jpg",
        "code": "01 · Extraction au cise.",
        "fileName": "S32-01-extraction-ciseau-fer-sacs-cuir-galerie.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Extraction au ciseau de fer et sacs de cuir dans une galerie du Cerro Rico",
        "labelEn": "Extraction au ciseau de fer et sacs de cuir dans une galerie du Cerro Rico"
      },
      {
        "driveId": "media/sujets/S-32/S32-02-vue-ensemble-potosi-1600-pied-montagne.jpg",
        "r2Url": "media/sujets/S-32/S32-02-vue-ensemble-potosi-1600-pied-montagne.jpg",
        "code": "02 · ★ Vue d'ensemble",
        "fileName": "S32-02-vue-ensemble-potosi-1600-pied-montagne.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble de Potosi vers 1600 au pied de la montagne d'argent",
        "labelEn": "Vue d'ensemble de Potosi vers 1600 au pied de la montagne d'argent"
      },
      {
        "driveId": "media/sujets/S-32/S32-03-cone-ocre-rouge-cerro-rico-dominant.jpg",
        "r2Url": "media/sujets/S-32/S32-03-cone-ocre-rouge-cerro-rico-dominant.jpg",
        "code": "03 · Cône ocre-rouge",
        "fileName": "S32-03-cone-ocre-rouge-cerro-rico-dominant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cône ocre-rouge du Cerro Rico dominant le haut plateau andin a 4 000 m",
        "labelEn": "Cône ocre-rouge du Cerro Rico dominant le haut plateau andin a 4 000 m"
      },
      {
        "driveId": "media/sujets/S-32/S32-04-mineurs-andins-mitayos-ponchos-laine-dev.jpg",
        "r2Url": "media/sujets/S-32/S32-04-mineurs-andins-mitayos-ponchos-laine-dev.jpg",
        "code": "04 · Mineurs andins mit.",
        "fileName": "S32-04-mineurs-andins-mitayos-ponchos-laine-dev.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs andins mitayos en ponchos de laine devant l'entree d'un boyau",
        "labelEn": "Mineurs andins mitayos en ponchos de laine devant l'entree d'un boyau"
      },
      {
        "driveId": "media/sujets/S-32/S32-05-moulins-hydrauliques-pierre-ribera-broya.jpg",
        "r2Url": "media/sujets/S-32/S32-05-moulins-hydrauliques-pierre-ribera-broya.jpg",
        "code": "05 · Moulins hydrauliqu.",
        "fileName": "S32-05-moulins-hydrauliques-pierre-ribera-broya.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moulins hydrauliques en pierre de la Ribera broyant le minerai d'argent",
        "labelEn": "Moulins hydrauliques en pierre de la Ribera broyant le minerai d'argent"
      },
      {
        "driveId": "media/sujets/S-32/S32-06-foulage-amalgamation-argent-bassins-dall.jpg",
        "r2Url": "media/sujets/S-32/S32-06-foulage-amalgamation-argent-bassins-dall.jpg",
        "code": "06 · Foulage et amalgam.",
        "fileName": "S32-06-foulage-amalgamation-argent-bassins-dall.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foulage et amalgamation de l'argent dans les bassins dalles d'un ingenio",
        "labelEn": "Foulage et amalgamation de l'argent dans les bassins dalles d'un ingenio"
      },
      {
        "driveId": "media/sujets/S-32/S32-07-fonte-barres-argent-frappe-marteau-piece.jpg",
        "r2Url": "media/sujets/S-32/S32-07-fonte-barres-argent-frappe-marteau-piece.jpg",
        "code": "07 · Fonte des barres",
        "fileName": "S32-07-fonte-barres-argent-frappe-marteau-piece.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fonte des barres d'argent et frappe au marteau des pieces de huit reales",
        "labelEn": "Fonte des barres d'argent et frappe au marteau des pieces de huit reales"
      },
      {
        "driveId": "media/sujets/S-32/S32-08-marche-andin-potosi-femmes-quechuas-pomm.jpg",
        "r2Url": "media/sujets/S-32/S32-08-marche-andin-potosi-femmes-quechuas-pomm.jpg",
        "code": "08 · Marche andin",
        "fileName": "S32-08-marche-andin-potosi-femmes-quechuas-pomm.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marche andin de Potosi : femmes quechuas, pommes de terre chuño et tissages",
        "labelEn": "Marche andin de Potosi : femmes quechuas, pommes de terre chuño et tissages"
      },
      {
        "driveId": "media/sujets/S-32/S32-09-caravane-centaines-lamas-repos-charges-b.jpg",
        "r2Url": "media/sujets/S-32/S32-09-caravane-centaines-lamas-repos-charges-b.jpg",
        "code": "09 · Caravane de centai.",
        "fileName": "S32-09-caravane-centaines-lamas-repos-charges-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caravane de centaines de lamas au repos charges de barres d'argent vers Arica",
        "labelEn": "Caravane de centaines de lamas au repos charges de barres d'argent vers Arica"
      },
      {
        "driveId": "media/sujets/S-32/S32-10-crepuscule-lagunes-artificielles-kari-ka.jpg",
        "r2Url": "media/sujets/S-32/S32-10-crepuscule-lagunes-artificielles-kari-ka.jpg",
        "code": "10 · Crepuscule",
        "fileName": "S32-10-crepuscule-lagunes-artificielles-kari-ka.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Crepuscule sur les lagunes artificielles kari-kari et le sommet du Cerro Rico",
        "labelEn": "Crepuscule sur les lagunes artificielles kari-kari et le sommet du Cerro Rico"
      }
    ],
    "code": "S-32",
    "title": "Mines d’argent de Potosí",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment l’argent d’une montagne andine a-t-il circulé jusqu’en Asie ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Bolivie actuelle, époque coloniale",
    "approach": "Suivre le minerai, les travailleurs et la monnaie sur une coupe puis une carte commerciale.",
    "site": "Cerro Rico et Casa de la Moneda, Potosí, Bolivie",
    "mapPlan": "Haut-plateau andin (4 000 m) → Cerro Rico → routes de l'argent vers le port de Lima/Arica",
    "howTo": "Procédé d'amalgamation au mercure : broyage du minerai par moulins hydrauliques, mélange avec le mercure de Huancavelica sur patios et fusion des lingots",
    "lat": -19.589,
    "lon": -65.753,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-31/S31-01-outillage-minier-romain-pics-fer-forge.jpg",
        "r2Url": "media/sujets/S-31/S31-01-outillage-minier-romain-pics-fer-forge.jpg",
        "code": "01 · Outillage minier r.",
        "fileName": "S31-01-outillage-minier-romain-pics-fer-forge.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage minier romain : pics en fer forge, battées en bois et lampes",
        "labelEn": "Outillage minier romain : pics en fer forge, battées en bois et lampes"
      },
      {
        "driveId": "media/sujets/S-31/S31-02-montagnes-alluvions-rouges-bierzo-avant.jpg",
        "r2Url": "media/sujets/S-31/S31-02-montagnes-alluvions-rouges-bierzo-avant.jpg",
        "code": "02 · ★ Montagnes d'allu.",
        "fileName": "S31-02-montagnes-alluvions-rouges-bierzo-avant.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Montagnes d'alluvions rouges du Bierzo avant l'ouverture des galeries",
        "labelEn": "Montagnes d'alluvions rouges du Bierzo avant l'ouverture des galeries"
      },
      {
        "driveId": "media/sujets/S-31/S31-03-ingenieur-militaire-romain-verifiant-pen.jpg",
        "r2Url": "media/sujets/S-31/S31-03-ingenieur-militaire-romain-verifiant-pen.jpg",
        "code": "03 · Ingenieur militair.",
        "fileName": "S31-03-ingenieur-militaire-romain-verifiant-pen.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingenieur militaire romain verifiant la pente d'un canal au chorobate",
        "labelEn": "Ingenieur militaire romain verifiant la pente d'un canal au chorobate"
      },
      {
        "driveId": "media/sujets/S-31/S31-04-mineurs-creusant-pic-fer-lampe-huile.jpg",
        "r2Url": "media/sujets/S-31/S31-04-mineurs-creusant-pic-fer-lampe-huile.jpg",
        "code": "04 · Mineurs creusant",
        "fileName": "S31-04-mineurs-creusant-pic-fer-lampe-huile.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs creusant au pic de fer et a la lampe a huile une galerie d'eau",
        "labelEn": "Mineurs creusant au pic de fer et a la lampe a huile une galerie d'eau"
      },
      {
        "driveId": "media/sujets/S-31/S31-05-lacher-eau-grands-reservoirs-superieurs.jpg",
        "r2Url": "media/sujets/S-31/S31-05-lacher-eau-grands-reservoirs-superieurs.jpg",
        "code": "05 · Lacher d'eau",
        "fileName": "S31-05-lacher-eau-grands-reservoirs-superieurs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lacher d'eau des grands reservoirs superieurs effondrant la falaise rouge",
        "labelEn": "Lacher d'eau des grands reservoirs superieurs effondrant la falaise rouge"
      },
      {
        "driveId": "media/sujets/S-31/S31-06-lavage-boues-auriferes-rigoles-agogae-ga.jpg",
        "r2Url": "media/sujets/S-31/S31-06-lavage-boues-auriferes-rigoles-agogae-ga.jpg",
        "code": "06 · Lavage des boues",
        "fileName": "S31-06-lavage-boues-auriferes-rigoles-agogae-ga.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lavage des boues auriferes dans les rigoles agogae garnies de bruyere",
        "labelEn": "Lavage des boues auriferes dans les rigoles agogae garnies de bruyere"
      },
      {
        "driveId": "media/sujets/S-31/S31-07-sechage-brulage-bruyeres-recueillir-pail.jpg",
        "r2Url": "media/sujets/S-31/S31-07-sechage-brulage-bruyeres-recueillir-pail.jpg",
        "code": "07 · Sechage et brulage",
        "fileName": "S31-07-sechage-brulage-bruyeres-recueillir-pail.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sechage et brulage des bruyeres pour recueillir les paillettes d'or pur",
        "labelEn": "Sechage et brulage des bruyeres pour recueillir les paillettes d'or pur"
      },
      {
        "driveId": "media/sujets/S-31/S31-08-campement-travailleurs-astures-familles.jpg",
        "r2Url": "media/sujets/S-31/S31-08-campement-travailleurs-astures-familles.jpg",
        "code": "08 · Pain d'epeautre",
        "fileName": "S31-08-campement-travailleurs-astures-familles.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement des travailleurs astures et familles : pain d'epeautre et foyer",
        "labelEn": "Campement des travailleurs astures et familles : pain d'epeautre et foyer"
      },
      {
        "driveId": "media/sujets/S-31/S31-09-mules-escorte-romaine-repos-portant-coff.jpg",
        "r2Url": "media/sujets/S-31/S31-09-mules-escorte-romaine-repos-portant-coff.jpg",
        "code": "09 · Mules sous escorte",
        "fileName": "S31-09-mules-escorte-romaine-repos-portant-coff.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mules sous escorte romaine au repos portant les coffres de lingots d'or",
        "labelEn": "Mules sous escorte romaine au repos portant les coffres de lingots d'or"
      },
      {
        "driveId": "media/sujets/S-31/S31-10-paysage-sculpte-pitons-argile-rouge-chat.jpg",
        "r2Url": "media/sujets/S-31/S31-10-paysage-sculpte-pitons-argile-rouge-chat.jpg",
        "code": "10 · Paysage sculpte",
        "fileName": "S31-10-paysage-sculpte-pitons-argile-rouge-chat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paysage sculpte de pitons d'argile rouge et chataigniers de Las Medulas",
        "labelEn": "Paysage sculpte de pitons d'argile rouge et chataigniers de Las Medulas"
      }
    ],
    "code": "S-31",
    "title": "Mines d’or de Las Médulas",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment des canaux ont-ils permis de transformer une montagne en mine ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Nord-ouest de l’Hispanie romaine, Haut-Empire",
    "approach": "Remonter l’eau sur une carte puis utiliser une coupe du relief pour expliquer son rôle.",
    "site": "Las Médulas, région du Bierzo, León, Espagne",
    "mapPlan": "Monts Cantabriques → réseau de canaux d'amenée d'eau des sommets → monts de Las Médulas",
    "howTo": "Technique de la ruina montium : creusement d'un labyrinthe de galeries aveugles dans la montagne alluviale et injection soudaine d'eau sous pression pour faire effondrer la roche",
    "lat": 42.459,
    "lon": -6.759,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-38/S38-01-charpentiers-assemblant-derrick-forage-p.jpg",
        "r2Url": "media/sujets/S-38/S38-01-charpentiers-assemblant-derrick-forage-p.jpg",
        "code": "01 · Charpentiers assem.",
        "fileName": "S38-01-charpentiers-assemblant-derrick-forage-p.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charpentiers assemblant un derrick de forage en pin",
        "labelEn": "Charpentiers assemblant un derrick de forage en pin"
      },
      {
        "driveId": "media/sujets/S-38/S38-02-chariots-chevaux-transportant-barils-pet.jpg",
        "r2Url": "media/sujets/S-38/S38-02-chariots-chevaux-transportant-barils-pet.jpg",
        "code": "02 · Chariots a chevaux",
        "fileName": "S38-02-chariots-chevaux-transportant-barils-pet.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chariots a chevaux transportant les barils de petrole",
        "labelEn": "Chariots a chevaux transportant les barils de petrole"
      },
      {
        "driveId": "media/sujets/S-38/S38-03-vallee-forestiere-oil-creek-suintements.jpg",
        "r2Url": "media/sujets/S-38/S38-03-vallee-forestiere-oil-creek-suintements.jpg",
        "code": "03 · ★ Vallee forestier.",
        "fileName": "S38-03-vallee-forestiere-oil-creek-suintements.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vallee forestiere d'Oil Creek et suintements naturels",
        "labelEn": "Vallee forestiere d'Oil Creek et suintements naturels"
      },
      {
        "driveId": "media/sujets/S-38/S38-04-edwin-drake-billy-smith-devant-abri.jpg",
        "r2Url": "media/sujets/S-38/S38-04-edwin-drake-billy-smith-devant-abri.jpg",
        "code": "04 · Edwin Drake",
        "fileName": "S38-04-edwin-drake-billy-smith-devant-abri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Edwin Drake et Billy Smith devant l'abri en planches",
        "labelEn": "Edwin Drake et Billy Smith devant l'abri en planches"
      },
      {
        "driveId": "media/sujets/S-38/S38-05-chaudiere-vapeur-trepan-forage-cable.jpg",
        "r2Url": "media/sujets/S-38/S38-05-chaudiere-vapeur-trepan-forage-cable.jpg",
        "code": "05 · Chaudiere a vapeur",
        "fileName": "S38-05-chaudiere-vapeur-trepan-forage-cable.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chaudiere a vapeur et trepan de forage au cable",
        "labelEn": "Chaudiere a vapeur et trepan de forage au cable"
      },
      {
        "driveId": "media/sujets/S-38/S38-06-coteau-couvert-derricks-bois-oil-creek.jpg",
        "r2Url": "media/sujets/S-38/S38-06-coteau-couvert-derricks-bois-oil-creek.jpg",
        "code": "06 · Coteau couvert",
        "fileName": "S38-06-coteau-couvert-derricks-bois-oil-creek.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coteau couvert de derricks en bois a Oil Creek (1865)",
        "labelEn": "Coteau couvert de derricks en bois a Oil Creek (1865)"
      },
      {
        "driveId": "media/sujets/S-38/S38-07-remplissage-barils-chene-cercles-puits.jpg",
        "r2Url": "media/sujets/S-38/S38-07-remplissage-barils-chene-cercles-puits.jpg",
        "code": "07 · Remplissage des ba.",
        "fileName": "S38-07-remplissage-barils-chene-cercles-puits.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Remplissage des barils de chene cercles au puits",
        "labelEn": "Remplissage des barils de chene cercles au puits"
      },
      {
        "driveId": "media/sujets/S-38/S38-08-flottille-barges-plates-chargees-barils.jpg",
        "r2Url": "media/sujets/S-38/S38-08-flottille-barges-plates-chargees-barils.jpg",
        "code": "08 · Flottille de barges",
        "fileName": "S38-08-flottille-barges-plates-chargees-barils.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flottille de barges plates chargees de barils sur l'eau",
        "labelEn": "Flottille de barges plates chargees de barils sur l'eau"
      },
      {
        "driveId": "media/sujets/S-38/S38-09-lampe-kerosene-laiton-verre-foyer-1865.jpg",
        "r2Url": "media/sujets/S-38/S38-09-lampe-kerosene-laiton-verre-foyer-1865.jpg",
        "code": "09 · Lampe a kerosene",
        "fileName": "S38-09-lampe-kerosene-laiton-verre-foyer-1865.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lampe a kerosene en laiton et verre dans un foyer (1865)",
        "labelEn": "Lampe a kerosene en laiton et verre dans un foyer (1865)"
      },
      {
        "driveId": "media/sujets/S-38/S38-10-derrick-bois-historique-drake-well-brume.jpg",
        "r2Url": "media/sujets/S-38/S38-10-derrick-bois-historique-drake-well-brume.jpg",
        "code": "10 · Derrick en bois",
        "fileName": "S38-10-derrick-bois-historique-drake-well-brume.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Derrick en bois historique de Drake Well dans la brume",
        "labelEn": "Derrick en bois historique de Drake Well dans la brume"
      }
    ],
    "code": "S-38",
    "title": "Pétrole et monde moderne",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment le contenu d’un baril a-t-il changé les déplacements et les objets du quotidien ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "États-Unis et réseaux mondiaux, XIXe–XXe siècles",
    "approach": "Suivre les fractions d’un baril par un schéma et situer leurs usages dans le temps.",
    "site": "Puits Drake, Titusville, comté de Crawford, Pennsylvanie, États-Unis",
    "mapPlan": "Vallée d'Oil Creek → Titusville → raffineries et oléoducs vers Philadelphie et New York",
    "howTo": "Naissance du forage pétrolier : tubage en fonte pour empêcher l'eau de s'infiltrer, trépan à percussion actionné à la vapeur et distillation fractionnée en kérosène",
    "lat": 41.627,
    "lon": -79.673,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-43/S43-01-maitre-sculpteur-maori-tangata-jardinier.jpg",
        "r2Url": "media/sujets/S-43/S43-01-maitre-sculpteur-maori-tangata-jardinier.jpg",
        "code": "01 · Maitre sculpteur m.",
        "fileName": "S43-01-maitre-sculpteur-maori-tangata-jardinier.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre sculpteur maori tangata et jardiniers en cape d'ecorce battue mahute",
        "labelEn": "Maitre sculpteur maori tangata et jardiniers en cape d'ecorce battue mahute"
      },
      {
        "driveId": "media/sujets/S-43/S43-02-construction-jardin-circulaire-pierres-v.jpg",
        "r2Url": "media/sujets/S-43/S43-02-construction-jardin-circulaire-pierres-v.jpg",
        "code": "02 · Construction d'un.",
        "fileName": "S43-02-construction-jardin-circulaire-pierres-v.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Construction d'un jardin circulaire en pierres volcaniques manavai contre le vent",
        "labelEn": "Construction d'un jardin circulaire en pierres volcaniques manavai contre le vent"
      },
      {
        "driveId": "media/sujets/S-43/S43-03-cote-volcanique-rapa-nui-1450-prairies.jpg",
        "r2Url": "media/sujets/S-43/S43-03-cote-volcanique-rapa-nui-1450-prairies.jpg",
        "code": "03 · ★ Prairies, palmie.",
        "fileName": "S43-03-cote-volcanique-rapa-nui-1450-prairies.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cote volcanique de Rapa Nui vers 1450 : prairies, palmiers anciens et cratere",
        "labelEn": "Cote volcanique de Rapa Nui vers 1450 : prairies, palmiers anciens et cratere"
      },
      {
        "driveId": "media/sujets/S-43/S43-04-paillage-lithique-cailloux-volcaniques-c.jpg",
        "r2Url": "media/sujets/S-43/S43-04-paillage-lithique-cailloux-volcaniques-c.jpg",
        "code": "04 · Paillage lithique",
        "fileName": "S43-04-paillage-lithique-cailloux-volcaniques-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paillage lithique de cailloux volcaniques conservant l'humidite autour des taros",
        "labelEn": "Paillage lithique de cailloux volcaniques conservant l'humidite autour des taros"
      },
      {
        "driveId": "media/sujets/S-43/S43-05-taille-tuf-volcanique-pic-basalte-toki.jpg",
        "r2Url": "media/sujets/S-43/S43-05-taille-tuf-volcanique-pic-basalte-toki.jpg",
        "code": "05 · Taille du tuf",
        "fileName": "S43-05-taille-tuf-volcanique-pic-basalte-toki.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Taille du tuf volcanique au pic de basalte toki dans la carriere de Rano Raraku",
        "labelEn": "Taille du tuf volcanique au pic de basalte toki dans la carriere de Rano Raraku"
      },
      {
        "driveId": "media/sujets/S-43/S43-06-cordages-epais-tressees-ecorce-hau-rondi.jpg",
        "r2Url": "media/sujets/S-43/S43-06-cordages-epais-tressees-ecorce-hau-rondi.jpg",
        "code": "06 · Cordages epais tre.",
        "fileName": "S43-06-cordages-epais-tressees-ecorce-hau-rondi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cordages epais tressees en ecorce de hau et rondins de bois cales sous un bloc",
        "labelEn": "Cordages epais tressees en ecorce de hau et rondins de bois cales sous un bloc"
      },
      {
        "driveId": "media/sujets/S-43/S43-07-maison-bateau-hare-paenga-bordure-basalt.jpg",
        "r2Url": "media/sujets/S-43/S43-07-maison-bateau-hare-paenga-bordure-basalt.jpg",
        "code": "07 · Maison-bateau hare.",
        "fileName": "S43-07-maison-bateau-hare-paenga-bordure-basalt.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maison-bateau hare paenga a bordure de basalte taille et toit en chaume de jonc",
        "labelEn": "Maison-bateau hare paenga a bordure de basalte taille et toit en chaume de jonc"
      },
      {
        "driveId": "media/sujets/S-43/S43-08-vasques-creusees-basalte-taheta-recueill.jpg",
        "r2Url": "media/sujets/S-43/S43-08-vasques-creusees-basalte-taheta-recueill.jpg",
        "code": "08 · Vasques creusees",
        "fileName": "S43-08-vasques-creusees-basalte-taheta-recueill.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vasques creusees dans le basalte taheta recueillant l'eau de pluie sur la cote",
        "labelEn": "Vasques creusees dans le basalte taheta recueillant l'eau de pluie sur la cote"
      },
      {
        "driveId": "media/sujets/S-43/S43-09-cuisson-familiale-four-polynesien-pierre.jpg",
        "r2Url": "media/sujets/S-43/S43-09-cuisson-familiale-four-polynesien-pierre.jpg",
        "code": "09 · Patates douces",
        "fileName": "S43-09-cuisson-familiale-four-polynesien-pierre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisson familiale dans le four polynesien en pierres chaudes umu : patates douces",
        "labelEn": "Cuisson familiale dans le four polynesien en pierres chaudes umu : patates douces"
      },
      {
        "driveId": "media/sujets/S-43/S43-10-aube-pacifique-enclos-agricoles-pierre-s.jpg",
        "r2Url": "media/sujets/S-43/S43-10-aube-pacifique-enclos-agricoles-pierre-s.jpg",
        "code": "10 · Aube pacifique",
        "fileName": "S43-10-aube-pacifique-enclos-agricoles-pierre-s.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aube pacifique sur les enclos agricoles en pierre seche manavai de Rapa Nui",
        "labelEn": "Aube pacifique sur les enclos agricoles en pierre seche manavai de Rapa Nui"
      }
    ],
    "code": "S-43",
    "title": "Ressources sur Rapa Nui",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment cultiver sur une île exposée au vent et aux sols inégaux ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Rapa Nui, avant et après les premiers contacts européens",
    "approach": "Montrer un jardin de pierres, cartographier les sols et rapprocher plusieurs indices environnementaux.",
    "site": "Plaine de Vinapu et versants du Maunga Terevaka, île de Pâques (Rapa Nui), Chili",
    "mapPlan": "Isolement du Pacifique Sud oriental → plateau central et jardins lithiques de Rapa Nui",
    "howTo": "Agronomie de résilience insulaire : paillage lithique (manavai) en pierres volcaniques protégeant l'humidité du sol, réduisant l'évaporation et libérant des minéraux",
    "lat": -27.112,
    "lon": -109.349,
    "linkedPlaceId": null,
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-30/S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "r2Url": "media/sujets/S-30/S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "code": "01 · Constantin XI, cap.",
        "fileName": "S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur le chemin de ronde de Saint-Romain : Constantin XI, capitaines génois en armure milanaise et artisans volontaires",
        "labelEn": "Sur le chemin de ronde de Saint-Romain : Constantin XI, capitaines génois en armure milanaise et artisans volontaires"
      },
      {
        "driveId": "media/sujets/S-30/S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "r2Url": "media/sujets/S-30/S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "code": "02 · Fossé, avant-mur",
        "fileName": "S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe vivante de la triple enceinte théodosienne de Constantinople (1453) : fossé, avant-mur et chaînages de brique rouge",
        "labelEn": "Coupe vivante de la triple enceinte théodosienne de Constantinople (1453) : fossé, avant-mur et chaînages de brique rouge"
      },
      {
        "driveId": "media/sujets/S-30/S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "r2Url": "media/sujets/S-30/S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "code": "03 · Tailleurs de pierre",
        "fileName": "S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tailleurs de pierre calibrant au gabarit de bois les grands boulets sphériques en granit pour les bombardes de 1453",
        "labelEn": "Tailleurs de pierre calibrant au gabarit de bois les grands boulets sphériques en granit pour les bombardes de 1453"
      },
      {
        "driveId": "media/sujets/S-30/S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "r2Url": "media/sujets/S-30/S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "code": "04 · Artilleurs et fond.",
        "fileName": "S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artilleurs et fondeurs calant la gigantesque bombarde de bronze d'Orban et ses boulets de granit face à la porte Saint-Romain",
        "labelEn": "Artilleurs et fondeurs calant la gigantesque bombarde de bronze d'Orban et ses boulets de granit face à la porte Saint-Romain"
      },
      {
        "driveId": "media/sujets/S-30/S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "r2Url": "media/sujets/S-30/S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "code": "05 · Aube du 22",
        "fileName": "S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aube du 22 avril 1453 : bœufs et marins ottomans hissant les fustes sur une voie de madriers graissés par-dessus Galata",
        "labelEn": "Aube du 22 avril 1453 : bœufs et marins ottomans hissant les fustes sur une voie de madriers graissés par-dessus Galata"
      },
      {
        "driveId": "media/sujets/S-30/S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "r2Url": "media/sujets/S-30/S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "code": "06 · Coulée du bronze",
        "fileName": "S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fonderie de campagne ottomane : coulée du bronze en fusion d'une grande bombarde de siège (printemps 1453)",
        "labelEn": "Fonderie de campagne ottomane : coulée du bronze en fusion d'une grande bombarde de siège (printemps 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "r2Url": "media/sujets/S-30/S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "code": "07 · Assemblage du pont",
        "fileName": "S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblage du pont flottant sur tonneaux de bois franchissant la Corne d'Or face aux Blachernes (mai 1453)",
        "labelEn": "Assemblage du pont flottant sur tonneaux de bois franchissant la Corne d'Or face aux Blachernes (mai 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "r2Url": "media/sujets/S-30/S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "code": "08 · ★ Forteresse de Ru.",
        "fileName": "S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La forteresse de Rumeli Hisari contrôlant le goulet le plus étroit du Bosphore entre l'Asie et l'Europe (1452--1453)",
        "labelEn": "La forteresse de Rumeli Hisari contrôlant le goulet le plus étroit du Bosphore entre l'Asie et l'Europe (1452--1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "r2Url": "media/sujets/S-30/S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "code": "09 · Grande chaîne",
        "fileName": "S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande chaîne en fer forgé soutenue par des radeaux de bois verrouillant l'entrée de la Corne d'Or (avril 1453)",
        "labelEn": "La grande chaîne en fer forgé soutenue par des radeaux de bois verrouillant l'entrée de la Corne d'Or (avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "r2Url": "media/sujets/S-30/S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "code": "10 · Puisage en citerne",
        "fileName": "S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ravitaillement d'une famille de Constantinople pendant le siège : puisage en citerne voûtée, pain d'orge, olives et poisson salé",
        "labelEn": "Ravitaillement d'une famille de Constantinople pendant le siège : puisage en citerne voûtée, pain d'orge, olives et poisson salé"
      },
      {
        "driveId": "media/sujets/S-30/S30-11-familles-toutes-generations-reunies-port.jpg",
        "r2Url": "media/sujets/S-30/S30-11-familles-toutes-generations-reunies-port.jpg",
        "code": "11 · Familles toutes gé.",
        "fileName": "S30-11-familles-toutes-generations-reunies-port.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Familles toutes générations réunies sous les portiques de marbre et de brique de Constantinople au printemps 1453",
        "labelEn": "Familles toutes générations réunies sous les portiques de marbre et de brique de Constantinople au printemps 1453"
      },
      {
        "driveId": "media/sujets/S-30/S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "r2Url": "media/sujets/S-30/S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "code": "12 · Campement ottoman.",
        "fileName": "S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement ottoman déployé face à la triple enceinte théodosienne au lever du jour (avril 1453)",
        "labelEn": "Campement ottoman déployé face à la triple enceinte théodosienne au lever du jour (avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "r2Url": "media/sujets/S-30/S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "code": "13 · Mineurs serbes",
        "fileName": "S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs serbes de Novo Brdo étayant une galerie de sape souterraine sous les Blachernes (mai 1453)",
        "labelEn": "Mineurs serbes de Novo Brdo étayant une galerie de sape souterraine sous les Blachernes (mai 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "r2Url": "media/sujets/S-30/S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "code": "14 · Caraques génoises",
        "fileName": "S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caraques génoises et impériales forçant le blocus des fustes ottomanes en mer de Marmara (20 avril 1453)",
        "labelEn": "Caraques génoises et impériales forçant le blocus des fustes ottomanes en mer de Marmara (20 avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "r2Url": "media/sujets/S-30/S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "code": "15 · Habitants, femmes",
        "fileName": "S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nuit sur la brèche du Lycus (mai 1453) : habitants, femmes et soldats rebouchant le rempart avec des tonneaux de terre",
        "labelEn": "Nuit sur la brèche du Lycus (mai 1453) : habitants, femmes et soldats rebouchant le rempart avec des tonneaux de terre"
      }
    ],
    "code": "S-30",
    "title": "Chute de Constantinople",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment le triple rempart qui avait protégé Constantinople pendant mille ans a-t-il affronté en quatorze cent cinquante-trois l'artillerie géante et des navires hissés par-dessus une colline ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Constantinople, 1453",
    "approach": "Bâties au cinquième siècle, les murailles théodosiennes alternent calcaire blanc et lits de briques rouges parasismiques sur trois lignes de défense, tandis qu'une lourde chaîne de fer verrouille la Corne d'Or.",
    "site": "Murailles théodosiennes et Corne d'Or, Constantinople (Istanbul), Türkiye",
    "mapPlan": "Mer de Marmara → détroit du Bosphore → Corne d'Or barrée par la chaîne et remparts terrestres",
    "howTo": "Au printemps quatorze cent cinquante-trois, le sultan Mehmed deux combine d'immenses bombardes de bronze fondues sur place avec une voie de madriers graissés pour faire glisser soixante-dix navires par-dessus Galata.",
    "lat": 41.0082,
    "lon": 28.9784,
    "linkedPlaceId": "constantinople-1453",
    "baseHearts": 29
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-22/S22-01-nef-eglise-ancienne-reconvertie-grenier.jpg",
        "r2Url": "media/sujets/S-22/S22-01-nef-eglise-ancienne-reconvertie-grenier.jpg",
        "code": "01 · ★ Nef d'eglise anc.",
        "fileName": "S22-01-nef-eglise-ancienne-reconvertie-grenier.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nef d'eglise ancienne reconvertie en grenier a ble kolkhozien avec sacs",
        "labelEn": "Nef d'eglise ancienne reconvertie en grenier a ble kolkhozien avec sacs"
      },
      {
        "driveId": "media/sujets/S-22/S22-02-eglise-orthodoxe-rurale-brique-blanchie.jpg",
        "r2Url": "media/sujets/S-22/S22-02-eglise-orthodoxe-rurale-brique-blanchie.jpg",
        "code": "02 · Eglise orthodoxe r.",
        "fileName": "S22-02-eglise-orthodoxe-rurale-brique-blanchie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Eglise orthodoxe rurale en brique blanchie au milieu des champs en hiver",
        "labelEn": "Eglise orthodoxe rurale en brique blanchie au milieu des champs en hiver"
      },
      {
        "driveId": "media/sujets/S-22/S22-03-echafaudage-bois-cale-autour-clocher-lor.jpg",
        "r2Url": "media/sujets/S-22/S22-03-echafaudage-bois-cale-autour-clocher-lor.jpg",
        "code": "03 · Echafaudage en bois",
        "fileName": "S22-03-echafaudage-bois-cale-autour-clocher-lor.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Echafaudage en bois cale autour d'un clocher lors de la depose d'une cloche",
        "labelEn": "Echafaudage en bois cale autour d'un clocher lors de la depose d'une cloche"
      },
      {
        "driveId": "media/sujets/S-22/S22-04-pendule-foucault-coupole-eglise-amenagee.jpg",
        "r2Url": "media/sujets/S-22/S22-04-pendule-foucault-coupole-eglise-amenagee.jpg",
        "code": "04 · Pendule de Foucault",
        "fileName": "S22-04-pendule-foucault-coupole-eglise-amenagee.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pendule de Foucault et coupole d'eglise amenagee en planetarium scientifique",
        "labelEn": "Pendule de Foucault et coupole d'eglise amenagee en planetarium scientifique"
      },
      {
        "driveId": "media/sujets/S-22/S22-05-restaurateur-examinant-fresque-ancienne.jpg",
        "r2Url": "media/sujets/S-22/S22-05-restaurateur-examinant-fresque-ancienne.jpg",
        "code": "05 · Restaurateur exami.",
        "fileName": "S22-05-restaurateur-examinant-fresque-ancienne.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Restaurateur examinant une fresque ancienne sous badigeon de chaux",
        "labelEn": "Restaurateur examinant une fresque ancienne sous badigeon de chaux"
      },
      {
        "driveId": "media/sujets/S-22/S22-06-coin-icones-anciennes-bois-eclaire-veill.jpg",
        "r2Url": "media/sujets/S-22/S22-06-coin-icones-anciennes-bois-eclaire-veill.jpg",
        "code": "06 · Coin d'icones anci.",
        "fileName": "S22-06-coin-icones-anciennes-bois-eclaire-veill.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coin d'icones anciennes sur bois eclaire d'une veilleuse dans une isba",
        "labelEn": "Coin d'icones anciennes sur bois eclaire d'une veilleuse dans une isba"
      },
      {
        "driveId": "media/sujets/S-22/S22-07-grand-mere-russe-enfant-allumant-cierge.jpg",
        "r2Url": "media/sujets/S-22/S22-07-grand-mere-russe-enfant-allumant-cierge.jpg",
        "code": "07 · Grand-mere russe",
        "fileName": "S22-07-grand-mere-russe-enfant-allumant-cierge.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand-mere russe et enfant allumant un cierge de cire dans une chapelle",
        "labelEn": "Grand-mere russe et enfant allumant un cierge de cire dans une chapelle"
      },
      {
        "driveId": "media/sujets/S-22/S22-08-conservation-clandestine-livres-liturgiq.jpg",
        "r2Url": "media/sujets/S-22/S22-08-conservation-clandestine-livres-liturgiq.jpg",
        "code": "08 · Conservation cland.",
        "fileName": "S22-08-conservation-clandestine-livres-liturgiq.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Conservation clandestine de livres liturgiques relies de cuir dans un coffre",
        "labelEn": "Conservation clandestine de livres liturgiques relies de cuir dans un coffre"
      },
      {
        "driveId": "media/sujets/S-22/S22-09-reouverture-refection-bois-toiture-eglis.jpg",
        "r2Url": "media/sujets/S-22/S22-09-reouverture-refection-bois-toiture-eglis.jpg",
        "code": "09 · Reouverture et ref.",
        "fileName": "S22-09-reouverture-refection-bois-toiture-eglis.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reouverture et refection en bois de la toiture d'une eglise en 1988",
        "labelEn": "Reouverture et refection en bois de la toiture d'une eglise en 1988"
      },
      {
        "driveId": "media/sujets/S-22/S22-10-lumiere-aube-coupoles-patinees-monastere.jpg",
        "r2Url": "media/sujets/S-22/S22-10-lumiere-aube-coupoles-patinees-monastere.jpg",
        "code": "10 · Lumiere d'aube",
        "fileName": "S22-10-lumiere-aube-coupoles-patinees-monastere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumiere d'aube sur les coupoles patinees d'un monastere russe ancien",
        "labelEn": "Lumiere d'aube sur les coupoles patinees d'un monastere russe ancien"
      }
    ],
    "code": "S-22",
    "title": "Églises sous le régime soviétique",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Pourquoi certaines églises ont-elles été fermées, démolies ou reconverties ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "URSS, 1917–1991",
    "approach": "Suivre le parcours d’un bâtiment sur trois plans datés et comparer les usages.",
    "site": "Moscou, Saint-Pétersbourg et provinces russes / ukrainiennes, URSS",
    "mapPlan": "Territoire soviétique → Moscou (cathédrale du Christ-Sauveur) et villes industrielles",
    "howTo": "Processus de reconversion d'État : inventaire confiscatoire des métaux précieux, démolition par explosifs ou transformation en entrepôts, musées de l'athéisme ou piscines",
    "lat": 55.755,
    "lon": 37.617,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-24/S24-01-chantier-hydraulique-barrage-terre-milli.jpg",
        "r2Url": "media/sujets/S-24/S24-01-chantier-hydraulique-barrage-terre-milli.jpg",
        "code": "01 · Milliers de paniers",
        "fileName": "S24-01-chantier-hydraulique-barrage-terre-milli.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier hydraulique de barrage en terre : milliers de paniers sur palanches",
        "labelEn": "Chantier hydraulique de barrage en terre : milliers de paniers sur palanches"
      },
      {
        "driveId": "media/sujets/S-24/S24-02-plaine-agricole-henan-1958-villages-terr.jpg",
        "r2Url": "media/sujets/S-24/S24-02-plaine-agricole-henan-1958-villages-terr.jpg",
        "code": "02 · ★ Villages en terre",
        "fileName": "S24-02-plaine-agricole-henan-1958-villages-terr.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Plaine agricole du Henan en 1958 : villages en terre battue et parcelles",
        "labelEn": "Plaine agricole du Henan en 1958 : villages en terre battue et parcelles"
      },
      {
        "driveId": "media/sujets/S-24/S24-03-paysans-maconnant-petits-fourneaux-coniq.jpg",
        "r2Url": "media/sujets/S-24/S24-03-paysans-maconnant-petits-fourneaux-coniq.jpg",
        "code": "03 · Paysans maconnant",
        "fileName": "S24-03-paysans-maconnant-petits-fourneaux-coniq.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paysans maconnant des petits fourneaux coniques en argile et brique crue",
        "labelEn": "Paysans maconnant des petits fourneaux coniques en argile et brique crue"
      },
      {
        "driveId": "media/sujets/S-24/S24-04-soufflets-manuels-bois-alimentant-fourne.jpg",
        "r2Url": "media/sujets/S-24/S24-04-soufflets-manuels-bois-alimentant-fourne.jpg",
        "code": "04 · Soufflets manuels",
        "fileName": "S24-04-soufflets-manuels-bois-alimentant-fourne.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Soufflets manuels en bois alimentant les fourneaux ruraux au crepuscule",
        "labelEn": "Soufflets manuels en bois alimentant les fourneaux ruraux au crepuscule"
      },
      {
        "driveId": "media/sujets/S-24/S24-05-collecte-outils-agricoles-chaudrons-font.jpg",
        "r2Url": "media/sujets/S-24/S24-05-collecte-outils-agricoles-chaudrons-font.jpg",
        "code": "05 · Collecte d'outils.",
        "fileName": "S24-05-collecte-outils-agricoles-chaudrons-font.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Collecte d'outils agricoles et chaudrons en fonte pres d'un fourneau",
        "labelEn": "Collecte d'outils agricoles et chaudrons en fonte pres d'un fourneau"
      },
      {
        "driveId": "media/sujets/S-24/S24-06-amenagement-houe-terrasses-agricoles-pie.jpg",
        "r2Url": "media/sujets/S-24/S24-06-amenagement-houe-terrasses-agricoles-pie.jpg",
        "code": "06 · Amenagement",
        "fileName": "S24-06-amenagement-houe-terrasses-agricoles-pie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Amenagement a la houe de terrasses agricoles en pierre sur une colline",
        "labelEn": "Amenagement a la houe de terrasses agricoles en pierre sur une colline"
      },
      {
        "driveId": "media/sujets/S-24/S24-07-cantine-collective-commune-rurale-grands.jpg",
        "r2Url": "media/sujets/S-24/S24-07-cantine-collective-commune-rurale-grands.jpg",
        "code": "07 · Grands woks",
        "fileName": "S24-07-cantine-collective-commune-rurale-grands.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cantine collective de commune rurale : grands woks de fonte sur foyer brique",
        "labelEn": "Cantine collective de commune rurale : grands woks de fonte sur foyer brique"
      },
      {
        "driveId": "media/sujets/S-24/S24-08-battage-pesee-gerbes-ble-aire-terre.jpg",
        "r2Url": "media/sujets/S-24/S24-08-battage-pesee-gerbes-ble-aire-terre.jpg",
        "code": "08 · Battage et pesee",
        "fileName": "S24-08-battage-pesee-gerbes-ble-aire-terre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Battage et pesee des gerbes de ble sur l'aire en terre battue de la commune",
        "labelEn": "Battage et pesee des gerbes de ble sur l'aire en terre battue de la commune"
      },
      {
        "driveId": "media/sujets/S-24/S24-09-creche-rurale-cour-ferme-pendant-travail.jpg",
        "r2Url": "media/sujets/S-24/S24-09-creche-rurale-cour-ferme-pendant-travail.jpg",
        "code": "09 · Creche rurale",
        "fileName": "S24-09-creche-rurale-cour-ferme-pendant-travail.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Creche rurale en cour de ferme pendant le travail collectif des champs",
        "labelEn": "Creche rurale en cour de ferme pendant le travail collectif des champs"
      },
      {
        "driveId": "media/sujets/S-24/S24-10-vestiges-petit-fourneau-rural-argile-env.jpg",
        "r2Url": "media/sujets/S-24/S24-10-vestiges-petit-fourneau-rural-argile-env.jpg",
        "code": "10 · Vestiges d'un petit",
        "fileName": "S24-10-vestiges-petit-fourneau-rural-argile-env.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vestiges d'un petit fourneau rural en argile envahi par les herbes a l'aube",
        "labelEn": "Vestiges d'un petit fourneau rural en argile envahi par les herbes a l'aube"
      }
    ],
    "code": "S-24",
    "title": "Grand Bond en avant",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment les objectifs de production ont-ils changé la vie d’un village ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chine, 1958–début des années 1960",
    "approach": "Suivre le grain du champ aux registres et rendre visibles les écarts entre déclarations et récoltes.",
    "site": "Communes populaires du Henan et provinces rurales, Chine",
    "mapPlan": "Plaine centrale de Chine → réseau des communes populaires et bassins agricoles",
    "howTo": "Mécanisme de distorsion planificatrice : collectivisation des terres, hauts fourneaux d'arrière-cour produisant de la fonte inutilisable et surévaluation dramatique des quotas",
    "lat": 34.765,
    "lon": 113.753,
    "linkedPlaceId": null,
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-23/S23-01-cour-imprimerie-brique-grise-pekin-1966.jpg",
        "r2Url": "media/sujets/S-23/S23-01-cour-imprimerie-brique-grise-pekin-1966.jpg",
        "code": "01 · ★ Cour d'imprimerie",
        "fileName": "S23-01-cour-imprimerie-brique-grise-pekin-1966.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cour d'imprimerie en brique grise a Pekin en 1966 avec caisses de livres",
        "labelEn": "Cour d'imprimerie en brique grise a Pekin en 1966 avec caisses de livres"
      },
      {
        "driveId": "media/sujets/S-23/S23-02-typographe-chinois-composant-forme-carac.jpg",
        "r2Url": "media/sujets/S-23/S23-02-typographe-chinois-composant-forme-carac.jpg",
        "code": "02 · Typographe chinois.",
        "fileName": "S23-02-typographe-chinois-composant-forme-carac.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Typographe chinois composant une forme de caracteres en plomb a la pince",
        "labelEn": "Typographe chinois composant une forme de caracteres en plomb a la pince"
      },
      {
        "driveId": "media/sujets/S-23/S23-03-reliure-serie-petits-carnets-poche-couve.jpg",
        "r2Url": "media/sujets/S-23/S23-03-reliure-serie-petits-carnets-poche-couve.jpg",
        "code": "03 · Reliure en serie",
        "fileName": "S23-03-reliure-serie-petits-carnets-poche-couve.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reliure en serie de petits carnets de poche sous couverture de vinyle rouge",
        "labelEn": "Reliure en serie de petits carnets de poche sous couverture de vinyle rouge"
      },
      {
        "driveId": "media/sujets/S-23/S23-04-ouvriers-vestes-coton-bleu-lisant-cercle.jpg",
        "r2Url": "media/sujets/S-23/S23-04-ouvriers-vestes-coton-bleu-lisant-cercle.jpg",
        "code": "04 · Ouvriers en vestes",
        "fileName": "S23-04-ouvriers-vestes-coton-bleu-lisant-cercle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ouvriers en vestes de coton bleu lisant en cercle pendant la pause d'atelier",
        "labelEn": "Ouvriers en vestes de coton bleu lisant en cercle pendant la pause d'atelier"
      },
      {
        "driveId": "media/sujets/S-23/S23-05-flot-bicyclettes-noires-flying-pigeon-av.jpg",
        "r2Url": "media/sujets/S-23/S23-05-flot-bicyclettes-noires-flying-pigeon-av.jpg",
        "code": "05 · Flot de bicyclettes",
        "fileName": "S23-05-flot-bicyclettes-noires-flying-pigeon-av.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flot de bicyclettes noires Flying Pigeon sur une avenue bordee de platanes",
        "labelEn": "Flot de bicyclettes noires Flying Pigeon sur une avenue bordee de platanes"
      },
      {
        "driveId": "media/sujets/S-23/S23-06-haut-parleur-rural-poteau-bois-bord.jpg",
        "r2Url": "media/sujets/S-23/S23-06-haut-parleur-rural-poteau-bois-bord.jpg",
        "code": "06 · Haut-parleur rural",
        "fileName": "S23-06-haut-parleur-rural-poteau-bois-bord.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Haut-parleur rural sur poteau de bois au bord des rizieres en terrasses",
        "labelEn": "Haut-parleur rural sur poteau de bois au bord des rizieres en terrasses"
      },
      {
        "driveId": "media/sujets/S-23/S23-07-pause-lecture-cultivateurs-assis-digue-r.jpg",
        "r2Url": "media/sujets/S-23/S23-07-pause-lecture-cultivateurs-assis-digue-r.jpg",
        "code": "07 · Pause de lecture",
        "fileName": "S23-07-pause-lecture-cultivateurs-assis-digue-r.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pause de lecture des cultivateurs assis sur la digue d'une riziere (1968)",
        "labelEn": "Pause de lecture des cultivateurs assis sur la digue d'une riziere (1968)"
      },
      {
        "driveId": "media/sujets/S-23/S23-08-peintre-enseignes-calligraphiant-grand-p.jpg",
        "r2Url": "media/sujets/S-23/S23-08-peintre-enseignes-calligraphiant-grand-p.jpg",
        "code": "08 · Peintre d'enseigne.",
        "fileName": "S23-08-peintre-enseignes-calligraphiant-grand-p.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Peintre d'enseignes calligraphiant au grand pinceau des caracteres blancs",
        "labelEn": "Peintre d'enseignes calligraphiant au grand pinceau des caracteres blancs"
      },
      {
        "driveId": "media/sujets/S-23/S23-09-interieur-domestique-chinois-1968-thermo.jpg",
        "r2Url": "media/sujets/S-23/S23-09-interieur-domestique-chinois-1968-thermo.jpg",
        "code": "09 · Thermos emailles.",
        "fileName": "S23-09-interieur-domestique-chinois-1968-thermo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Interieur domestique chinois de 1968 : thermos emailles, radio et carnets",
        "labelEn": "Interieur domestique chinois de 1968 : thermos emailles, radio et carnets"
      },
      {
        "driveId": "media/sujets/S-23/S23-10-exemplaires-historiques-patines-sacoche.jpg",
        "r2Url": "media/sujets/S-23/S23-10-exemplaires-historiques-patines-sacoche.jpg",
        "code": "10 · Exemplaires histor.",
        "fileName": "S23-10-exemplaires-historiques-patines-sacoche.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Exemplaires historiques patines, sacoche de toile kaki et stylo-plume",
        "labelEn": "Exemplaires historiques patines, sacoche de toile kaki et stylo-plume"
      }
    ],
    "code": "S-23",
    "title": "Mao et le Petit Livre rouge",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment un recueil de citations est-il devenu un objet du quotidien ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chine, années 1960–1970",
    "approach": "Suivre un exemplaire de l’impression à la lecture collective, avec comparaison des éditions.",
    "site": "Imprimeries d'État de Pékin et places publiques, Chine",
    "mapPlan": "Territoire chinois → Pékin → diffusion de masse dans les usines, écoles et casernes",
    "howTo": "Industrie de masse du livre de poche : format compact en vinyle rouge souple, sélection thématique de citations simples récitées quotidiennement en groupe",
    "lat": 39.904,
    "lon": 116.407,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-28/S28-01-charpentiers-macons-batissant-filature-t.jpg",
        "r2Url": "media/sujets/S-28/S28-01-charpentiers-macons-batissant-filature-t.jpg",
        "code": "01 · Charpentiers et ma.",
        "fileName": "S28-01-charpentiers-macons-batissant-filature-t.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charpentiers et macons batissant la filature de Tomioka en bois et brique rouge",
        "labelEn": "Charpentiers et macons batissant la filature de Tomioka en bois et brique rouge"
      },
      {
        "driveId": "media/sujets/S-28/S28-02-baie-yokohama-quais-pierre-1872-navires.jpg",
        "r2Url": "media/sujets/S-28/S28-02-baie-yokohama-quais-pierre-1872-navires.jpg",
        "code": "02 · ★ Navires a roues",
        "fileName": "S28-02-baie-yokohama-quais-pierre-1872-navires.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Baie de Yokohama et quais en pierre vers 1872 : navires a roues a aubes",
        "labelEn": "Baie de Yokohama et quais en pierre vers 1872 : navires a roues a aubes"
      },
      {
        "driveId": "media/sujets/S-28/S28-03-voyageurs-kimono-habits-occidentaux-meij.jpg",
        "r2Url": "media/sujets/S-28/S28-03-voyageurs-kimono-habits-occidentaux-meij.jpg",
        "code": "03 · Voyageurs en kimono",
        "fileName": "S28-03-voyageurs-kimono-habits-occidentaux-meij.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Voyageurs en kimono et habits occidentaux Meiji devant la gare de Shimbashi",
        "labelEn": "Voyageurs en kimono et habits occidentaux Meiji devant la gare de Shimbashi"
      },
      {
        "driveId": "media/sujets/S-28/S28-04-premiere-locomotive-vapeur-arrivant-quai.jpg",
        "r2Url": "media/sujets/S-28/S28-04-premiere-locomotive-vapeur-arrivant-quai.jpg",
        "code": "04 · Premiere locomotive",
        "fileName": "S28-04-premiere-locomotive-vapeur-arrivant-quai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Premiere locomotive a vapeur arrivant sur le quai pave de Tokyo en 1872",
        "labelEn": "Premiere locomotive a vapeur arrivant sur le quai pave de Tokyo en 1872"
      },
      {
        "driveId": "media/sujets/S-28/S28-05-grande-halle-devidage-soie-tomioka-bassi.jpg",
        "r2Url": "media/sujets/S-28/S28-05-grande-halle-devidage-soie-tomioka-bassi.jpg",
        "code": "05 · Bassines de cuivre",
        "fileName": "S28-05-grande-halle-devidage-soie-tomioka-bassi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande halle de devidage de la soie a Tomioka : bassines de cuivre et rouages",
        "labelEn": "Grande halle de devidage de la soie a Tomioka : bassines de cuivre et rouages"
      },
      {
        "driveId": "media/sujets/S-28/S28-06-pose-poteaux-bois-premier-reseau-telegra.jpg",
        "r2Url": "media/sujets/S-28/S28-06-pose-poteaux-bois-premier-reseau-telegra.jpg",
        "code": "06 · Pose des poteaux",
        "fileName": "S28-06-pose-poteaux-bois-premier-reseau-telegra.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pose des poteaux en bois du premier reseau telegraphique le long du Tokaido",
        "labelEn": "Pose des poteaux en bois du premier reseau telegraphique le long du Tokaido"
      },
      {
        "driveId": "media/sujets/S-28/S28-07-imprimerie-tokyo-1878-presse-cylindre-ti.jpg",
        "r2Url": "media/sujets/S-28/S28-07-imprimerie-tokyo-1878-presse-cylindre-ti.jpg",
        "code": "07 · Presse a cylindre",
        "fileName": "S28-07-imprimerie-tokyo-1878-presse-cylindre-ti.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Imprimerie de Tokyo en 1878 : presse a cylindre tirant un journal quotidien",
        "labelEn": "Imprimerie de Tokyo en 1878 : presse a cylindre tirant un journal quotidien"
      },
      {
        "driveId": "media/sujets/S-28/S28-08-rue-ginza-batie-brique-pousse-pousse.jpg",
        "r2Url": "media/sujets/S-28/S28-08-rue-ginza-batie-brique-pousse-pousse.jpg",
        "code": "08 · Rue de Ginza",
        "fileName": "S28-08-rue-ginza-batie-brique-pousse-pousse.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rue de Ginza batie en brique avec pousse-pousse jinrikisha et reverberes a gaz",
        "labelEn": "Rue de Ginza batie en brique avec pousse-pousse jinrikisha et reverberes a gaz"
      },
      {
        "driveId": "media/sujets/S-28/S28-09-salle-ecole-primaire-meiji-enfants-japon.jpg",
        "r2Url": "media/sujets/S-28/S28-09-salle-ecole-primaire-meiji-enfants-japon.jpg",
        "code": "09 · Enfants japonais d.",
        "fileName": "S28-09-salle-ecole-primaire-meiji-enfants-japon.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle d'ecole primaire Meiji : enfants japonais devant pupitres en bois et carte",
        "labelEn": "Salle d'ecole primaire Meiji : enfants japonais devant pupitres en bois et carte"
      },
      {
        "driveId": "media/sujets/S-28/S28-10-montre-gousset-argent-carnet-relie-roule.jpg",
        "r2Url": "media/sujets/S-28/S28-10-montre-gousset-argent-carnet-relie-roule.jpg",
        "code": "10 · Montre a gousset",
        "fileName": "S28-10-montre-gousset-argent-carnet-relie-roule.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Montre a gousset en argent, carnet relie et rouleau de soie grege de Tomioka",
        "labelEn": "Montre a gousset en argent, carnet relie et rouleau de soie grege de Tomioka"
      }
    ],
    "code": "S-28",
    "title": "Restauration de Meiji",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment le Japon a-t-il transformé ses institutions en une génération ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Japon, à partir de 1868",
    "approach": "L’école dans le temple. Partir d’une ardoise et du trajet d’une enfant pour montrer comment des locaux existants ont servi aux écoles au début des réformes de Meiji.",
    "site": "Japon, village à documenter",
    "mapPlan": "Situer le Japon et le lieu si un exemple local est documenté.",
    "howTo": "Relier la réforme de 1872 aux locaux réutilisés et comparer les catégories du bilan de 1875.",
    "lat": 35.676,
    "lon": 139.65,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-21/S21-01-assemblee-delegues-ouvriers-autour-table.jpg",
        "r2Url": "media/sujets/S-21/S21-01-assemblee-delegues-ouvriers-autour-table.jpg",
        "code": "01 · ★ Assemblee de del.",
        "fileName": "S21-01-assemblee-delegues-ouvriers-autour-table.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblee de delegues ouvriers autour de tables en bois a Smolny",
        "labelEn": "Assemblee de delegues ouvriers autour de tables en bois a Smolny"
      },
      {
        "driveId": "media/sujets/S-21/S21-02-classe-alphabetisation-soir-adultes-atel.jpg",
        "r2Url": "media/sujets/S-21/S21-02-classe-alphabetisation-soir-adultes-atel.jpg",
        "code": "02 · Classe d'alphabeti.",
        "fileName": "S21-02-classe-alphabetisation-soir-adultes-atel.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Classe d'alphabetisation du soir pour adultes dans un atelier (1920)",
        "labelEn": "Classe d'alphabetisation du soir pour adultes dans un atelier (1920)"
      },
      {
        "driveId": "media/sujets/S-21/S21-03-affiches-typographiques-anciennes-lampe.jpg",
        "r2Url": "media/sujets/S-21/S21-03-affiches-typographiques-anciennes-lampe.jpg",
        "code": "03 · Affiches typograph.",
        "fileName": "S21-03-affiches-typographiques-anciennes-lampe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Affiches typographiques anciennes et lampe a petrole sur table de bois",
        "labelEn": "Affiches typographiques anciennes et lampe a petrole sur table de bois"
      },
      {
        "driveId": "media/sujets/S-21/S21-04-quais-neva-gelee-ponts-petrograd-brume.jpg",
        "r2Url": "media/sujets/S-21/S21-04-quais-neva-gelee-ponts-petrograd-brume.jpg",
        "code": "04 · Quais",
        "fileName": "S21-04-quais-neva-gelee-ponts-petrograd-brume.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quais de la Neva gelée et ponts de Petrograd dans la brume d'hiver 1917",
        "labelEn": "Quais de la Neva gelée et ponts de Petrograd dans la brume d'hiver 1917"
      },
      {
        "driveId": "media/sujets/S-21/S21-05-ouvriers-metallurgistes-usine-poutilov-m.jpg",
        "r2Url": "media/sujets/S-21/S21-05-ouvriers-metallurgistes-usine-poutilov-m.jpg",
        "code": "05 · Ouvriers metallurg.",
        "fileName": "S21-05-ouvriers-metallurgistes-usine-poutilov-m.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ouvriers metallurgistes de l'usine Poutilov en manteaux de laine (1917)",
        "labelEn": "Ouvriers metallurgistes de l'usine Poutilov en manteaux de laine (1917)"
      },
      {
        "driveId": "media/sujets/S-21/S21-06-grand-atelier-forge-locomotives-vapeur-u.jpg",
        "r2Url": "media/sujets/S-21/S21-06-grand-atelier-forge-locomotives-vapeur-u.jpg",
        "code": "06 · Grand atelier",
        "fileName": "S21-06-grand-atelier-forge-locomotives-vapeur-u.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand atelier de forge et locomotives a vapeur de l'usine Poutilov (1917)",
        "labelEn": "Grand atelier de forge et locomotives a vapeur de l'usine Poutilov (1917)"
      },
      {
        "driveId": "media/sujets/S-21/S21-07-presse-rotative-imprimant-journaux-decre.jpg",
        "r2Url": "media/sujets/S-21/S21-07-presse-rotative-imprimant-journaux-decre.jpg",
        "code": "07 · Presse rotative im.",
        "fileName": "S21-07-presse-rotative-imprimant-journaux-decre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Presse rotative imprimant des journaux et decrets en cyrillique (1917)",
        "labelEn": "Presse rotative imprimant des journaux et decrets en cyrillique (1917)"
      },
      {
        "driveId": "media/sujets/S-21/S21-08-tramway-electrique-rouge-ivoire-1917-ave.jpg",
        "r2Url": "media/sujets/S-21/S21-08-tramway-electrique-rouge-ivoire-1917-ave.jpg",
        "code": "08 · Tramway electrique.",
        "fileName": "S21-08-tramway-electrique-rouge-ivoire-1917-ave.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tramway electrique rouge et ivoire de 1917 sur une avenue enneigee",
        "labelEn": "Tramway electrique rouge et ivoire de 1917 sur une avenue enneigee"
      },
      {
        "driveId": "media/sujets/S-21/S21-09-file-attente-hivernale-devant-boulangeri.jpg",
        "r2Url": "media/sujets/S-21/S21-09-file-attente-hivernale-devant-boulangeri.jpg",
        "code": "09 · File d'attente hiv.",
        "fileName": "S21-09-file-attente-hivernale-devant-boulangeri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "File d'attente hivernale devant une boulangerie en brique de Petrograd",
        "labelEn": "File d'attente hivernale devant une boulangerie en brique de Petrograd"
      },
      {
        "driveId": "media/sujets/S-21/S21-10-salle-telegraphe-operateurs-transmettant.jpg",
        "r2Url": "media/sujets/S-21/S21-10-salle-telegraphe-operateurs-transmettant.jpg",
        "code": "10 · Salle du telegraphe",
        "fileName": "S21-10-salle-telegraphe-operateurs-transmettant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle du telegraphe : operateurs transmettant les depêches sur bande papier",
        "labelEn": "Salle du telegraphe : operateurs transmettant les depêches sur bande papier"
      }
    ],
    "code": "S-21",
    "title": "Révolution bolchevique",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment des conseils locaux ont-ils contribué à un changement de régime ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Russie, 1917–début des années 1920",
    "approach": "Suivre un ouvrier entre usine, soviet et rue sur une carte de Petrograd, puis comparer février et octobre.",
    "site": "Petrograd (Saint-Pétersbourg), Russie",
    "mapPlan": "Golfe de Finlande → delta de la Neva → forteresse Pierre-et-Paul, institut Smolny et palais d'Hiver",
    "howTo": "Chronologie de l'insurrection urbaine : prise de contrôle méthodique des ponts sur la Neva, du télégraphe central, de la gare de Finlande et signal du croiseur Aurore",
    "lat": 59.934,
    "lon": 30.335,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-25/S25-01-arrivee-jeunes-citadins-zhiqing-charrett.jpg",
        "r2Url": "media/sujets/S-25/S25-01-arrivee-jeunes-citadins-zhiqing-charrett.jpg",
        "code": "01 · Arrivee de jeunes",
        "fileName": "S25-01-arrivee-jeunes-citadins-zhiqing-charrett.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Arrivee de jeunes citadins zhiqing en charrette dans un village du nord",
        "labelEn": "Arrivee de jeunes citadins zhiqing en charrette dans un village du nord"
      },
      {
        "driveId": "media/sujets/S-25/S25-02-quai-gare-1968-locomotive-vapeur-jeunes.jpg",
        "r2Url": "media/sujets/S-25/S25-02-quai-gare-1968-locomotive-vapeur-jeunes.jpg",
        "code": "02 · ★ Quai de gare",
        "fileName": "S25-02-quai-gare-1968-locomotive-vapeur-jeunes.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quai de gare en 1968 : locomotive a vapeur et jeunes urbains avec paquetages",
        "labelEn": "Quai de gare en 1968 : locomotive a vapeur et jeunes urbains avec paquetages"
      },
      {
        "driveId": "media/sujets/S-25/S25-03-murs-brique-grise-campus-pekin-couverts.jpg",
        "r2Url": "media/sujets/S-25/S25-03-murs-brique-grise-campus-pekin-couverts.jpg",
        "code": "03 · Murs en brique",
        "fileName": "S25-03-murs-brique-grise-campus-pekin-couverts.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Murs en brique grise d'un campus de Pekin couverts de grandes affiches manuscrites",
        "labelEn": "Murs en brique grise d'un campus de Pekin couverts de grandes affiches manuscrites"
      },
      {
        "driveId": "media/sujets/S-25/S25-04-calligraphie-encre-noire-grand-pinceau-l.jpg",
        "r2Url": "media/sujets/S-25/S25-04-calligraphie-encre-noire-grand-pinceau-l.jpg",
        "code": "04 · Calligraphie a l'e.",
        "fileName": "S25-04-calligraphie-encre-noire-grand-pinceau-l.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Calligraphie a l'encre noire au grand pinceau sur larges feuilles de papier",
        "labelEn": "Calligraphie a l'encre noire au grand pinceau sur larges feuilles de papier"
      },
      {
        "driveId": "media/sujets/S-25/S25-05-apprentissage-repiquage-riz-cotes-paysan.jpg",
        "r2Url": "media/sujets/S-25/S25-05-apprentissage-repiquage-riz-cotes-paysan.jpg",
        "code": "05 · Apprentissage du r.",
        "fileName": "S25-05-apprentissage-repiquage-riz-cotes-paysan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Apprentissage du repiquage du riz aux cotes d'un paysan experimente (1970)",
        "labelEn": "Apprentissage du repiquage du riz aux cotes d'un paysan experimente (1970)"
      },
      {
        "driveId": "media/sujets/S-25/S25-06-troupe-rurale-repetant-scene-opera-moder.jpg",
        "r2Url": "media/sujets/S-25/S25-06-troupe-rurale-repetant-scene-opera-moder.jpg",
        "code": "06 · Troupe rurale repe.",
        "fileName": "S25-06-troupe-rurale-repetant-scene-opera-moder.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Troupe rurale repetant une scene d'opera moderne sur une estrade en bois",
        "labelEn": "Troupe rurale repetant une scene d'opera moderne sur une estrade en bois"
      },
      {
        "driveId": "media/sujets/S-25/S25-07-atelier-usine-textile-shanghai-1970-meti.jpg",
        "r2Url": "media/sujets/S-25/S25-07-atelier-usine-textile-shanghai-1970-meti.jpg",
        "code": "07 · Metiers en fonte",
        "fileName": "S25-07-atelier-usine-textile-shanghai-1970-meti.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier d'usine textile de Shanghai en 1970 : metiers en fonte et banderoles",
        "labelEn": "Atelier d'usine textile de Shanghai en 1970 : metiers en fonte et banderoles"
      },
      {
        "driveId": "media/sujets/S-25/S25-08-medecin-pieds-nus-trousse-bois-soignant.jpg",
        "r2Url": "media/sujets/S-25/S25-08-medecin-pieds-nus-trousse-bois-soignant.jpg",
        "code": "08 · Medecin aux pieds",
        "fileName": "S25-08-medecin-pieds-nus-trousse-bois-soignant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Medecin aux pieds nus avec trousse de bois soignant des villageois",
        "labelEn": "Medecin aux pieds nus avec trousse de bois soignant des villageois"
      },
      {
        "driveId": "media/sujets/S-25/S25-09-reouverture-examens-universitaires-1977.jpg",
        "r2Url": "media/sujets/S-25/S25-09-reouverture-examens-universitaires-1977.jpg",
        "code": "09 · Etudiants en salle",
        "fileName": "S25-09-reouverture-examens-universitaires-1977.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reouverture des examens universitaires en 1977 : etudiants en salle d'etude",
        "labelEn": "Reouverture des examens universitaires en 1977 : etudiants en salle d'etude"
      },
      {
        "driveId": "media/sujets/S-25/S25-10-cahiers-epoque-gamelle-aluminium-gourde.jpg",
        "r2Url": "media/sujets/S-25/S25-10-cahiers-epoque-gamelle-aluminium-gourde.jpg",
        "code": "10 · Cahiers d'epoque.",
        "fileName": "S25-10-cahiers-epoque-gamelle-aluminium-gourde.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cahiers d'epoque, gamelle en aluminium et gourde entouree de toile",
        "labelEn": "Cahiers d'epoque, gamelle en aluminium et gourde entouree de toile"
      }
    ],
    "code": "S-25",
    "title": "Révolution culturelle chinoise",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment une campagne politique a-t-elle transformé l’école et la transmission du patrimoine ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chine, 1966–1976",
    "approach": "Suivre une école et un objet culturel à travers témoignages et archives datées.",
    "site": "Universités et collèges de Pékin, Shanghai et provinces, Chine",
    "mapPlan": "Chine urbaine → université de Pékin → campagnes de rééducation paysanne",
    "howTo": "Dynamique de mobilisation idéologique : rédaction de dazibao (journaux muraux manuscrits), destruction des « Quatre Vieilleries » et séances publiques de critique",
    "lat": 31.23,
    "lon": 121.473,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-26/S26-01-redaction-cahier-doleances-villageois-sa.jpg",
        "r2Url": "media/sujets/S-26/S26-01-redaction-cahier-doleances-villageois-sa.jpg",
        "code": "01 · ★ Redaction d'un c.",
        "fileName": "S26-01-redaction-cahier-doleances-villageois-sa.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Redaction d'un cahier de doleances par les villageois dans une salle paroissiale",
        "labelEn": "Redaction d'un cahier de doleances par les villageois dans une salle paroissiale"
      },
      {
        "driveId": "media/sujets/S-26/S26-02-perspective-versailles-rues-pavees-paris.jpg",
        "r2Url": "media/sujets/S-26/S26-02-perspective-versailles-rues-pavees-paris.jpg",
        "code": "02 · Perspective de Ver.",
        "fileName": "S26-02-perspective-versailles-rues-pavees-paris.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Perspective de Versailles et des rues pavees de Paris au printemps 1789",
        "labelEn": "Perspective de Versailles et des rues pavees de Paris au printemps 1789"
      },
      {
        "driveId": "media/sujets/S-26/S26-03-deputes-reunis-grande-salle-nue-jeu.jpg",
        "r2Url": "media/sujets/S-26/S26-03-deputes-reunis-grande-salle-nue-jeu.jpg",
        "code": "03 · Deputes reunis",
        "fileName": "S26-03-deputes-reunis-grande-salle-nue-jeu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les deputes reunis dans la grande salle nue du Jeu de Paume en juin 1789",
        "labelEn": "Les deputes reunis dans la grande salle nue du Jeu de Paume en juin 1789"
      },
      {
        "driveId": "media/sujets/S-26/S26-04-chapelier-parisien-cousant-cocardes-ruba.jpg",
        "r2Url": "media/sujets/S-26/S26-04-chapelier-parisien-cousant-cocardes-ruba.jpg",
        "code": "04 · Chapelier parisien.",
        "fileName": "S26-04-chapelier-parisien-cousant-cocardes-ruba.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chapelier parisien cousant des cocardes de ruban bleu blanc rouge (juillet 1789)",
        "labelEn": "Chapelier parisien cousant des cocardes de ruban bleu blanc rouge (juillet 1789)"
      },
      {
        "driveId": "media/sujets/S-26/S26-05-presse-typographique-bois-imprimant-decl.jpg",
        "r2Url": "media/sujets/S-26/S26-05-presse-typographique-bois-imprimant-decl.jpg",
        "code": "05 · Presse typographiq.",
        "fileName": "S26-05-presse-typographique-bois-imprimant-decl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Presse typographique en bois imprimant la Declaration des droits de l'homme",
        "labelEn": "Presse typographique en bois imprimant la Declaration des droits de l'homme"
      },
      {
        "driveId": "media/sujets/S-26/S26-06-citoyens-lisant-nouvelles-affiches-colle.jpg",
        "r2Url": "media/sujets/S-26/S26-06-citoyens-lisant-nouvelles-affiches-colle.jpg",
        "code": "06 · Citoyens lisant",
        "fileName": "S26-06-citoyens-lisant-nouvelles-affiches-colle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Citoyens lisant les nouvelles affiches collees sur un mur en pierre du Palais-Royal",
        "labelEn": "Citoyens lisant les nouvelles affiches collees sur un mur en pierre du Palais-Royal"
      },
      {
        "driveId": "media/sujets/S-26/S26-07-file-matinale-familles-devant-boulangeri.jpg",
        "r2Url": "media/sujets/S-26/S26-07-file-matinale-familles-devant-boulangeri.jpg",
        "code": "07 · File matinale",
        "fileName": "S26-07-file-matinale-familles-devant-boulangeri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "File matinale des familles devant une boulangerie du faubourg Saint-Antoine",
        "labelEn": "File matinale des familles devant une boulangerie du faubourg Saint-Antoine"
      },
      {
        "driveId": "media/sujets/S-26/S26-08-club-civique-deliberant-soir-lueur-lustr.jpg",
        "r2Url": "media/sujets/S-26/S26-08-club-civique-deliberant-soir-lueur-lustr.jpg",
        "code": "08 · Club civique delib.",
        "fileName": "S26-08-club-civique-deliberant-soir-lueur-lustr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Club civique deliberant le soir a la lueur des lustres a chandelles",
        "labelEn": "Club civique deliberant le soir a la lueur des lustres a chandelles"
      },
      {
        "driveId": "media/sujets/S-26/S26-09-verification-billets-assignats-papier-fi.jpg",
        "r2Url": "media/sujets/S-26/S26-09-verification-billets-assignats-papier-fi.jpg",
        "code": "09 · Verification des b.",
        "fileName": "S26-09-verification-billets-assignats-papier-fi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Verification des billets d'assignats sur papier filigrane chez un marchand",
        "labelEn": "Verification des billets d'assignats sur papier filigrane chez un marchand"
      },
      {
        "driveId": "media/sujets/S-26/S26-10-exemplaire-imprime-1789-cocarde-laine-an.jpg",
        "r2Url": "media/sujets/S-26/S26-10-exemplaire-imprime-1789-cocarde-laine-an.jpg",
        "code": "10 · Exemplaire imprime",
        "fileName": "S26-10-exemplaire-imprime-1789-cocarde-laine-an.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Exemplaire imprime de 1789, cocarde de laine ancienne et plume sur bureau",
        "labelEn": "Exemplaire imprime de 1789, cocarde de laine ancienne et plume sur bureau"
      }
    ],
    "code": "S-26",
    "title": "Révolution française",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment le prix du pain et la crise fiscale ont-ils pesé sur la mobilisation ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "France, à partir de 1789",
    "approach": "Partir d’un panier et d’un cahier de doléances puis comparer prix et salaire journalier.",
    "site": "Paris et Versailles, Île-de-France, France",
    "mapPlan": "Bassin parisien → Versailles → faubourg Saint-Antoine, Bastille et marché des Halles",
    "howTo": "Économie politique de l'émeute : envolée du prix du pain à 14,5 sous (80 % du salaire ouvrier), marche des femmes sur Versailles en octobre et réquisition des grains",
    "lat": 48.856,
    "lon": 2.352,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-29/S29-01-acheminement-pied-mules-calees-pierres-p.jpg",
        "r2Url": "media/sujets/S-29/S29-01-acheminement-pied-mules-calees-pierres-p.jpg",
        "code": "01 · Acheminement a pied",
        "fileName": "S29-01-acheminement-pied-mules-calees-pierres-p.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement a pied et par mules calees des pierres vers le pic Bonnet-a-l'Eveque",
        "labelEn": "Acheminement a pied et par mules calees des pierres vers le pic Bonnet-a-l'Eveque"
      },
      {
        "driveId": "media/sujets/S-29/S29-02-macons-haitiens-montant-mortier-chaux-pr.jpg",
        "r2Url": "media/sujets/S-29/S29-02-macons-haitiens-montant-mortier-chaux-pr.jpg",
        "code": "02 · Macons haitiens mo.",
        "fileName": "S29-02-macons-haitiens-montant-mortier-chaux-pr.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Macons haitiens montant au mortier de chaux la proue en pierre de la Citadelle",
        "labelEn": "Macons haitiens montant au mortier de chaux la proue en pierre de la Citadelle"
      },
      {
        "driveId": "media/sujets/S-29/S29-03-montagnes-tropicales-abruptes-nord-haiti.jpg",
        "r2Url": "media/sujets/S-29/S29-03-montagnes-tropicales-abruptes-nord-haiti.jpg",
        "code": "03 · ★ Montagnes tropic.",
        "fileName": "S29-03-montagnes-tropicales-abruptes-nord-haiti.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Montagnes tropicales abruptes du Nord d'Haiti dominant la Plaine du Nord",
        "labelEn": "Montagnes tropicales abruptes du Nord d'Haiti dominant la Plaine du Nord"
      },
      {
        "driveId": "media/sujets/S-29/S29-04-citadelle-laferriere-achevee-dominant-me.jpg",
        "r2Url": "media/sujets/S-29/S29-04-citadelle-laferriere-achevee-dominant-me.jpg",
        "code": "04 · Citadelle Laferrie.",
        "fileName": "S29-04-citadelle-laferriere-achevee-dominant-me.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La Citadelle Laferriere achevee dominant la mer de nuages a 900 m d'altitude",
        "labelEn": "La Citadelle Laferriere achevee dominant la mer de nuages a 900 m d'altitude"
      },
      {
        "driveId": "media/sujets/S-29/S29-05-lecture-publique-proclamation-abolition.jpg",
        "r2Url": "media/sujets/S-29/S29-05-lecture-publique-proclamation-abolition.jpg",
        "code": "05 · Lecture publique",
        "fileName": "S29-05-lecture-publique-proclamation-abolition.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lecture publique de la proclamation d'abolition sur une place en pierre au Cap (1793)",
        "labelEn": "Lecture publique de la proclamation d'abolition sur une place en pierre au Cap (1793)"
      },
      {
        "driveId": "media/sujets/S-29/S29-06-ancien-moulin-canne-sucre-aqueduc-pierre.jpg",
        "r2Url": "media/sujets/S-29/S29-06-ancien-moulin-canne-sucre-aqueduc-pierre.jpg",
        "code": "06 · Ancien moulin",
        "fileName": "S29-06-ancien-moulin-canne-sucre-aqueduc-pierre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ancien moulin a canne a sucre et aqueduc en pierre de taille dans la plaine",
        "labelEn": "Ancien moulin a canne a sucre et aqueduc en pierre de taille dans la plaine"
      },
      {
        "driveId": "media/sujets/S-29/S29-07-hissage-charpente-bois-calee-canon-bronz.jpg",
        "r2Url": "media/sujets/S-29/S29-07-hissage-charpente-bois-calee-canon-bronz.jpg",
        "code": "07 · Hissage sur charpe.",
        "fileName": "S29-07-hissage-charpente-bois-calee-canon-bronz.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hissage sur charpente de bois calee d'un canon de bronze dans une casemate",
        "labelEn": "Hissage sur charpente de bois calee d'un canon de bronze dans une casemate"
      },
      {
        "driveId": "media/sujets/S-29/S29-08-citernes-voutees-pierre-recueillant-eau.jpg",
        "r2Url": "media/sujets/S-29/S29-08-citernes-voutees-pierre-recueillant-eau.jpg",
        "code": "08 · Citernes voutees",
        "fileName": "S29-08-citernes-voutees-pierre-recueillant-eau.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Citernes voutees en pierre recueillant l'eau de pluie au coeur de la forteresse",
        "labelEn": "Citernes voutees en pierre recueillant l'eau de pluie au coeur de la forteresse"
      },
      {
        "driveId": "media/sujets/S-29/S29-09-marche-libre-bourg-haitien-1808-paniers.jpg",
        "r2Url": "media/sujets/S-29/S29-09-marche-libre-bourg-haitien-1808-paniers.jpg",
        "code": "09 · Paniers de cafe,",
        "fileName": "S29-09-marche-libre-bourg-haitien-1808-paniers.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marche libre d'un bourg haitien vers 1808 : paniers de cafe, manioc et tissus",
        "labelEn": "Marche libre d'un bourg haitien vers 1808 : paniers de cafe, manioc et tissus"
      },
      {
        "driveId": "media/sujets/S-29/S29-10-lumiere-doree-aube-eperon-monumental-pie.jpg",
        "r2Url": "media/sujets/S-29/S29-10-lumiere-doree-aube-eperon-monumental-pie.jpg",
        "code": "10 · Lumiere dorée",
        "fileName": "S29-10-lumiere-doree-aube-eperon-monumental-pie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumiere dorée de l'aube sur l'eperon monumental en pierre de la Citadelle",
        "labelEn": "Lumiere dorée de l'aube sur l'eperon monumental en pierre de la Citadelle"
      }
    ],
    "code": "S-29",
    "title": "Révolution haïtienne",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment des personnes réduites en esclavage ont-elles renversé l’ordre colonial ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Saint-Domingue, 1791–1804",
    "approach": "Suivre plusieurs acteurs sur une carte des plantations, des ports et des alliances changeantes.",
    "site": "Plaine du Nord, Bois-Caïman et Crête-à-Pierrot, Saint-Domingue (Haïti)",
    "mapPlan": "Île d'Hispaniola → plaine sucrière du Nord de Saint-Domingue → forteresse de la Crête-à-Pierrot",
    "howTo": "Stratégie militaire anticoloniale : cérémonie fédératrice de Bois-Caïman, incendie coordonné des plantations sucrières, tactique de guérilla et guerre d'usure contre l'armée napoléonienne",
    "lat": 19.759,
    "lon": -72.204,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-27/S27-01-quartier-ancoats-manchester-1830-filatur.jpg",
        "r2Url": "media/sujets/S-27/S27-01-quartier-ancoats-manchester-1830-filatur.jpg",
        "code": "01 · ★ Filatures en bri.",
        "fileName": "S27-01-quartier-ancoats-manchester-1830-filatur.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quartier d'Ancoats a Manchester en 1830 : filatures en brique le long du canal",
        "labelEn": "Quartier d'Ancoats a Manchester en 1830 : filatures en brique le long du canal"
      },
      {
        "driveId": "media/sujets/S-27/S27-02-ingenieur-mecanicien-reglant-regulateur.jpg",
        "r2Url": "media/sujets/S-27/S27-02-ingenieur-mecanicien-reglant-regulateur.jpg",
        "code": "02 · Ingenieur-mecanici.",
        "fileName": "S27-02-ingenieur-mecanicien-reglant-regulateur.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ingenieur-mecanicien reglant le regulateur a boules en laiton d'une machine Watt",
        "labelEn": "Ingenieur-mecanicien reglant le regulateur a boules en laiton d'une machine Watt"
      },
      {
        "driveId": "media/sujets/S-27/S27-03-grande-machine-vapeur-stationnaire-balan.jpg",
        "r2Url": "media/sujets/S-27/S27-03-grande-machine-vapeur-stationnaire-balan.jpg",
        "code": "03 · Grande machine",
        "fileName": "S27-03-grande-machine-vapeur-stationnaire-balan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande machine a vapeur stationnaire a balancier en fonte dans sa salle brique",
        "labelEn": "Grande machine a vapeur stationnaire a balancier en fonte dans sa salle brique"
      },
      {
        "driveId": "media/sujets/S-27/S27-04-salle-filature-arbres-transmission-plafo.jpg",
        "r2Url": "media/sujets/S-27/S27-04-salle-filature-arbres-transmission-plafo.jpg",
        "code": "04 · Salle de filature",
        "fileName": "S27-04-salle-filature-arbres-transmission-plafo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle de filature : arbres de transmission au plafond et courroies de cuir",
        "labelEn": "Salle de filature : arbres de transmission au plafond et courroies de cuir"
      },
      {
        "driveId": "media/sujets/S-27/S27-05-tisserands-surveillant-metiers-mecanique.jpg",
        "r2Url": "media/sujets/S-27/S27-05-tisserands-surveillant-metiers-mecanique.jpg",
        "code": "05 · Tisserands surveil.",
        "fileName": "S27-05-tisserands-surveillant-metiers-mecanique.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tisserands surveillant les metiers mecaniques en fonte sous verriere",
        "labelEn": "Tisserands surveillant les metiers mecaniques en fonte sous verriere"
      },
      {
        "driveId": "media/sujets/S-27/S27-06-barge-etroite-bois-tiree-cheval-chargean.jpg",
        "r2Url": "media/sujets/S-27/S27-06-barge-etroite-bois-tiree-cheval-chargean.jpg",
        "code": "06 · Barge etroite",
        "fileName": "S27-06-barge-etroite-bois-tiree-cheval-chargean.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Barge etroite en bois tiree par un cheval chargeant des balles de coton",
        "labelEn": "Barge etroite en bois tiree par un cheval chargeant des balles de coton"
      },
      {
        "driveId": "media/sujets/S-27/S27-07-atelier-chaudronnerie-rivetant-chaud-cha.jpg",
        "r2Url": "media/sujets/S-27/S27-07-atelier-chaudronnerie-rivetant-chaud-cha.jpg",
        "code": "07 · Atelier de chaudro.",
        "fileName": "S27-07-atelier-chaudronnerie-rivetant-chaud-cha.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier de chaudronnerie rivetant a chaud une chaudiere cylindrique en fer",
        "labelEn": "Atelier de chaudronnerie rivetant a chaud une chaudiere cylindrique en fer"
      },
      {
        "driveId": "media/sujets/S-27/S27-08-locomotive-vapeur-primitive-haute-chemin.jpg",
        "r2Url": "media/sujets/S-27/S27-08-locomotive-vapeur-primitive-haute-chemin.jpg",
        "code": "08 · Locomotive a vapeur",
        "fileName": "S27-08-locomotive-vapeur-primitive-haute-chemin.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Locomotive a vapeur primitive a haute cheminee sur rails en fer (1830)",
        "labelEn": "Locomotive a vapeur primitive a haute cheminee sur rails en fer (1830)"
      },
      {
        "driveId": "media/sujets/S-27/S27-09-rangee-maisons-ouvrieres-mitoyennes-briq.jpg",
        "r2Url": "media/sujets/S-27/S27-09-rangee-maisons-ouvrieres-mitoyennes-briq.jpg",
        "code": "09 · Rangee de maisons",
        "fileName": "S27-09-rangee-maisons-ouvrieres-mitoyennes-briq.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Rangee de maisons ouvrieres mitoyennes en brique rouge sous la brume",
        "labelEn": "Rangee de maisons ouvrieres mitoyennes en brique rouge sous la brume"
      },
      {
        "driveId": "media/sujets/S-27/S27-10-navette-bois-cercle-bobines-coton-manome.jpg",
        "r2Url": "media/sujets/S-27/S27-10-navette-bois-cercle-bobines-coton-manome.jpg",
        "code": "10 · Navette en bois",
        "fileName": "S27-10-navette-bois-cercle-bobines-coton-manome.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Navette en bois cerclé, bobines de coton et manometre en laiton ancien",
        "labelEn": "Navette en bois cerclé, bobines de coton et manometre en laiton ancien"
      }
    ],
    "code": "S-27",
    "title": "Révolution industrielle",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment l’usine a-t-elle changé le rythme d’une journée de travail ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Grande-Bretagne, XVIIIe–XIXe siècles",
    "approach": "Juxtaposer atelier domestique et filature, avec une horloge et une carte des approvisionnements.",
    "site": "Cromford Mill et Manchester (« Cottonopolis »), Derbyshire / Lancashire, Royaume-Uni",
    "mapPlan": "Bassin houiller anglais → vallée de la Derwent → filatures hydrauliques de Manchester",
    "howTo": "Standardisation de la production : passage du travail textile à domicile (putting-out) à l'usine mécanisée par machine à vapeur, cadencée par la cloche et les shifts de 14 h",
    "lat": 53.111,
    "lon": -1.556,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-19/S19-01-chantier-temple-bagan-voutes-brique-roug.jpg",
        "r2Url": "media/sujets/S-19/S19-01-chantier-temple-bagan-voutes-brique-roug.jpg",
        "code": "01 · Voutes en brique",
        "fileName": "S19-01-chantier-temple-bagan-voutes-brique-roug.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'un temple de Bagan : voutes en brique rouge sur echafaudages de bambou ligature",
        "labelEn": "Chantier d'un temple de Bagan : voutes en brique rouge sur echafaudages de bambou ligature"
      },
      {
        "driveId": "media/sujets/S-19/S19-02-outillage-batisseurs-bagan-moulage-briqu.jpg",
        "r2Url": "media/sujets/S-19/S19-02-outillage-batisseurs-bagan-moulage-briqu.jpg",
        "code": "02 · Moulage des briques",
        "fileName": "S19-02-outillage-batisseurs-bagan-moulage-briqu.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage des batisseurs de Bagan : moulage des briques et ciselure du stuc de chaux frais",
        "labelEn": "Outillage des batisseurs de Bagan : moulage des briques et ciselure du stuc de chaux frais"
      },
      {
        "driveId": "media/sujets/S-19/S19-03-charrettes-zebus-repos-barques-teck-irra.jpg",
        "r2Url": "media/sujets/S-19/S19-03-charrettes-zebus-repos-barques-teck-irra.jpg",
        "code": "03 · Charrettes a zebus",
        "fileName": "S19-03-charrettes-zebus-repos-barques-teck-irra.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charrettes a zebus au repos et barques en teck sur l'Irrawaddy livrant briques et bois",
        "labelEn": "Charrettes a zebus au repos et barques en teck sur l'Irrawaddy livrant briques et bois"
      },
      {
        "driveId": "media/sujets/S-19/S19-04-boucle-fleuve-irrawaddy-plaine-semi-arid.jpg",
        "r2Url": "media/sujets/S-19/S19-04-boucle-fleuve-irrawaddy-plaine-semi-arid.jpg",
        "code": "04 · ★ Boucle du fleuve",
        "fileName": "S19-04-boucle-fleuve-irrawaddy-plaine-semi-arid.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boucle du fleuve Irrawaddy et plaine semi-aride de Bagan ponctuee de palmiers a sucre (XIIe s.)",
        "labelEn": "Boucle du fleuve Irrawaddy et plaine semi-aride de Bagan ponctuee de palmiers a sucre (XIIe s.)"
      },
      {
        "driveId": "media/sujets/S-19/S19-05-maitre-architecte-birman-moines-robe-ocr.jpg",
        "r2Url": "media/sujets/S-19/S19-05-maitre-architecte-birman-moines-robe-ocr.jpg",
        "code": "05 · Maitre architecte.",
        "fileName": "S19-05-maitre-architecte-birman-moines-robe-ocr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre architecte birman et moines en robe ocre consultant un plan sur feuilles de latanier",
        "labelEn": "Maitre architecte birman et moines en robe ocre consultant un plan sur feuilles de latanier"
      },
      {
        "driveId": "media/sujets/S-19/S19-06-pose-plaques-terre-cuite-vernissee-verte.jpg",
        "r2Url": "media/sujets/S-19/S19-06-pose-plaques-terre-cuite-vernissee-verte.jpg",
        "code": "06 · Pose des plaques",
        "fileName": "S19-06-pose-plaques-terre-cuite-vernissee-verte.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pose des plaques de terre cuite vernissee verte des Jataka sur la terrasse d'un stupa",
        "labelEn": "Pose des plaques de terre cuite vernissee verte des Jataka sur la terrasse d'un stupa"
      },
      {
        "driveId": "media/sujets/S-19/S19-07-plaine-sacree-bagan-son-apogee-v.jpg",
        "r2Url": "media/sujets/S-19/S19-07-plaine-sacree-bagan-son-apogee-v.jpg",
        "code": "07 · Temples de brique",
        "fileName": "S19-07-plaine-sacree-bagan-son-apogee-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Plaine sacree de Bagan a son apogee (v. 1200) : temples de brique rouge et stupas blancs",
        "labelEn": "Plaine sacree de Bagan a son apogee (v. 1200) : temples de brique rouge et stupas blancs"
      },
      {
        "driveId": "media/sujets/S-19/S19-08-paysans-bagan-entretenant-canaux-bassins.jpg",
        "r2Url": "media/sujets/S-19/S19-08-paysans-bagan-entretenant-canaux-bassins.jpg",
        "code": "08 · Paysans de Bagan",
        "fileName": "S19-08-paysans-bagan-entretenant-canaux-bassins.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Paysans de Bagan entretenant les canaux et bassins de retenue des eaux de mousson",
        "labelEn": "Paysans de Bagan entretenant les canaux et bassins de retenue des eaux de mousson"
      },
      {
        "driveId": "media/sujets/S-19/S19-09-atelier-familial-laque-birmane-bambou-tr.jpg",
        "r2Url": "media/sujets/S-19/S19-09-atelier-familial-laque-birmane-bambou-tr.jpg",
        "code": "09 · Atelier familial",
        "fileName": "S19-09-atelier-familial-laque-birmane-bambou-tr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier familial de laque birmane sur bambou tresse au pied d'une maison sur pilotis",
        "labelEn": "Atelier familial de laque birmane sur bambou tresse au pied d'une maison sur pilotis"
      },
      {
        "driveId": "media/sujets/S-19/S19-10-aube-doree-brume-fluviale-fleches-ancien.jpg",
        "r2Url": "media/sujets/S-19/S19-10-aube-doree-brume-fluviale-fleches-ancien.jpg",
        "code": "10 · Aube doree",
        "fileName": "S19-10-aube-doree-brume-fluviale-fleches-ancien.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aube doree et brume fluviale sur les fleches anciennes en brique rouge de Bagan",
        "labelEn": "Aube doree et brume fluviale sur les fleches anciennes en brique rouge de Bagan"
      }
    ],
    "code": "S-19",
    "title": "Bagan",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Comment comprendre le paysage de Bagan en suivant les usages de quelques temples ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Myanmar",
    "approach": "Passer d’une vue d’ensemble à deux édifices, puis relier leur plan aux pratiques documentées.",
    "site": "Plaine de Bagan, berges de l'Irrawaddy, région de Mandalay, Myanmar",
    "mapPlan": "Bassin de l'Irrawaddy → plaine aride de Bagan et ses 3 000 monuments bouddhistes",
    "howTo": "Architecture sacrée en brique cuite : stupas solides (zedi) abritant des reliques et temples creux (gu) à déambulatoires voûtés et fresques de jataka",
    "lat": 21.172,
    "lon": 94.858,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-12/S12-01-chantier-geoglyphe-nasca-retrait-manuel.jpg",
        "r2Url": "media/sujets/S-12/S12-01-chantier-geoglyphe-nasca-retrait-manuel.jpg",
        "code": "01 · Retrait manuel",
        "fileName": "S12-01-chantier-geoglyphe-nasca-retrait-manuel.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'un geoglyphe Nasca : retrait manuel des cailloux oxydes",
        "labelEn": "Chantier d'un geoglyphe Nasca : retrait manuel des cailloux oxydes"
      },
      {
        "driveId": "media/sujets/S-12/S12-02-outillage-nasca-piquets-huarango-cordes.jpg",
        "r2Url": "media/sujets/S-12/S12-02-outillage-nasca-piquets-huarango-cordes.jpg",
        "code": "02 · Outillage Nasca",
        "fileName": "S12-02-outillage-nasca-piquets-huarango-cordes.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage Nasca : piquets de huarango, cordes de coton et paniers",
        "labelEn": "Outillage Nasca : piquets de huarango, cordes de coton et paniers"
      },
      {
        "driveId": "media/sujets/S-12/S12-03-vue-depuis-collines-geoglyphe-colibri-pa.jpg",
        "r2Url": "media/sujets/S-12/S12-03-vue-depuis-collines-geoglyphe-colibri-pa.jpg",
        "code": "03 · ★ Vue depuis",
        "fileName": "S12-03-vue-depuis-collines-geoglyphe-colibri-pa.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue depuis les collines sur le geoglyphe du colibri dans la pampa",
        "labelEn": "Vue depuis les collines sur le geoglyphe du colibri dans la pampa"
      },
      {
        "driveId": "media/sujets/S-12/S12-04-plateau-desertique-pampa-jumana-perou-de.jpg",
        "r2Url": "media/sujets/S-12/S12-04-plateau-desertique-pampa-jumana-perou-de.jpg",
        "code": "04 · Plateau desertique",
        "fileName": "S12-04-plateau-desertique-pampa-jumana-perou-de.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Plateau desertique de la Pampa de Jumana au Perou devant les Andes",
        "labelEn": "Plateau desertique de la Pampa de Jumana au Perou devant les Andes"
      },
      {
        "driveId": "media/sujets/S-12/S12-05-arpenteurs-nasca-tendant-cordes-coton-au.jpg",
        "r2Url": "media/sujets/S-12/S12-05-arpenteurs-nasca-tendant-cordes-coton-au.jpg",
        "code": "05 · Arpenteurs Nasca t.",
        "fileName": "S12-05-arpenteurs-nasca-tendant-cordes-coton-au.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Arpenteurs Nasca tendant des cordes de coton autour de piquets de bois",
        "labelEn": "Arpenteurs Nasca tendant des cordes de coton autour de piquets de bois"
      },
      {
        "driveId": "media/sujets/S-12/S12-06-puits-spirale-aqueduc-puquio-galets-irri.jpg",
        "r2Url": "media/sujets/S-12/S12-06-puits-spirale-aqueduc-puquio-galets-irri.jpg",
        "code": "06 · Puits en spirale",
        "fileName": "S12-06-puits-spirale-aqueduc-puquio-galets-irri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Puits en spirale d'un aqueduc puquio en galets irrigant l'oasis",
        "labelEn": "Puits en spirale d'un aqueduc puquio en galets irrigant l'oasis"
      },
      {
        "driveId": "media/sujets/S-12/S12-07-potiers-nasca-peignant-engobes-mineraux.jpg",
        "r2Url": "media/sujets/S-12/S12-07-potiers-nasca-peignant-engobes-mineraux.jpg",
        "code": "07 · Potiers Nasca peig.",
        "fileName": "S12-07-potiers-nasca-peignant-engobes-mineraux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Potiers Nasca peignant aux engobes mineraux une ceramique polychrome",
        "labelEn": "Potiers Nasca peignant aux engobes mineraux une ceramique polychrome"
      },
      {
        "driveId": "media/sujets/S-12/S12-08-procession-rituelle-nasca-long-trapeze-f.jpg",
        "r2Url": "media/sujets/S-12/S12-08-procession-rituelle-nasca-long-trapeze-f.jpg",
        "code": "08 · Procession rituell.",
        "fileName": "S12-08-procession-rituelle-nasca-long-trapeze-f.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Procession rituelle Nasca le long d'un trapeze avec flutes d'argile",
        "labelEn": "Procession rituelle Nasca le long d'un trapeze avec flutes d'argile"
      },
      {
        "driveId": "media/sujets/S-12/S12-09-caravane-lamas-repos-portant-mais-coton.jpg",
        "r2Url": "media/sujets/S-12/S12-09-caravane-lamas-repos-portant-mais-coton.jpg",
        "code": "09 · Caravane de lamas",
        "fileName": "S12-09-caravane-lamas-repos-portant-mais-coton.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caravane de lamas au repos portant mais, coton et jarres vers Cahuachi",
        "labelEn": "Caravane de lamas au repos portant mais, coton et jarres vers Cahuachi"
      },
      {
        "driveId": "media/sujets/S-12/S12-10-lumiere-rasante-aube-lignes-anciennes-pa.jpg",
        "r2Url": "media/sujets/S-12/S12-10-lumiere-rasante-aube-lignes-anciennes-pa.jpg",
        "code": "10 · Lumiere rasante",
        "fileName": "S12-10-lumiere-rasante-aube-lignes-anciennes-pa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumiere rasante de l'aube sur les lignes anciennes de la Pampa de Nazca",
        "labelEn": "Lumiere rasante de l'aube sur les lignes anciennes de la Pampa de Nazca"
      }
    ],
    "code": "S-12",
    "title": "Les lignes de Nazca",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Comment tracer un dessin immense quand on travaille au niveau du sol ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pérou",
    "approach": "Passer d’un détail au sol à la vue aérienne, puis montrer un tracé à l’échelle.",
    "site": "Pampa de Jumana et Nazca, région d'Ica, Pérou",
    "mapPlan": "Côte Pacifique aride du Pérou → plateau désertique de Nazca entre Ingenio et Nazca",
    "howTo": "Procédé de géoglyphe : retrait de la couche superficielle de cailloux oxydés sombres pour révéler le gypse clair sous-jacent, tracé à la corde et piquets d'angle",
    "lat": -14.739,
    "lon": -75.13,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-02/S02-01-chantier-beton-arme-coffrages-bois-immeu.jpg",
        "r2Url": "media/sujets/S-02/S02-01-chantier-beton-arme-coffrages-bois-immeu.jpg",
        "code": "01 · Chantier en beton",
        "fileName": "S02-01-chantier-beton-arme-coffrages-bois-immeu.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier en beton arme et coffrages bois sur un immeuble de Hashima",
        "labelEn": "Chantier en beton arme et coffrages bois sur un immeuble de Hashima"
      },
      {
        "driveId": "media/sujets/S-02/S02-02-accostage-ferry-ravitaillant-hashima-eau.jpg",
        "r2Url": "media/sujets/S-02/S02-02-accostage-ferry-ravitaillant-hashima-eau.jpg",
        "code": "02 · Accostage du ferry",
        "fileName": "S02-02-accostage-ferry-ravitaillant-hashima-eau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Accostage du ferry ravitaillant Hashima en eau douce et vivres (1965)",
        "labelEn": "Accostage du ferry ravitaillant Hashima en eau douce et vivres (1965)"
      },
      {
        "driveId": "media/sujets/S-02/S02-03-bain-collectif-sento-mineurs-hashima-apr.jpg",
        "r2Url": "media/sujets/S-02/S02-03-bain-collectif-sento-mineurs-hashima-apr.jpg",
        "code": "03 · ★ Bain collectif s.",
        "fileName": "S02-03-bain-collectif-sento-mineurs-hashima-apr.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bain collectif sento des mineurs de Hashima apres le poste souterrain",
        "labelEn": "Bain collectif sento des mineurs de Hashima apres le poste souterrain"
      },
      {
        "driveId": "media/sujets/S-02/S02-04-silhouette-insulaire-hashima-1960-ceintu.jpg",
        "r2Url": "media/sujets/S-02/S02-04-silhouette-insulaire-hashima-1960-ceintu.jpg",
        "code": "04 · Silhouette insulai.",
        "fileName": "S02-04-silhouette-insulaire-hashima-1960-ceintu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Silhouette insulaire de Hashima en 1960 ceinturee de sa digue marine",
        "labelEn": "Silhouette insulaire de Hashima en 1960 ceinturee de sa digue marine"
      },
      {
        "driveId": "media/sujets/S-02/S02-05-mineurs-charbon-hashima-casque-lampe-dev.jpg",
        "r2Url": "media/sujets/S-02/S02-05-mineurs-charbon-hashima-casque-lampe-dev.jpg",
        "code": "05 · Mineurs de charbon",
        "fileName": "S02-05-mineurs-charbon-hashima-casque-lampe-dev.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs de charbon de Hashima en casque a lampe devant le puits (1962)",
        "labelEn": "Mineurs de charbon de Hashima en casque a lampe devant le puits (1962)"
      },
      {
        "driveId": "media/sujets/S-02/S02-06-equipement-minier-showa-lampes-pics-berl.jpg",
        "r2Url": "media/sujets/S-02/S02-06-equipement-minier-showa-lampes-pics-berl.jpg",
        "code": "06 · Equipement minier.",
        "fileName": "S02-06-equipement-minier-showa-lampes-pics-berl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Equipement minier Showa : lampes, pics et berlines a charbon sur rails",
        "labelEn": "Equipement minier Showa : lampes, pics et berlines a charbon sur rails"
      },
      {
        "driveId": "media/sujets/S-02/S02-07-escaliers-exterieurs-beton-hashima-anime.jpg",
        "r2Url": "media/sujets/S-02/S02-07-escaliers-exterieurs-beton-hashima-anime.jpg",
        "code": "07 · Escaliers exterieu.",
        "fileName": "S02-07-escaliers-exterieurs-beton-hashima-anime.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Escaliers exterieurs en beton de Hashima animes par familles et linges",
        "labelEn": "Escaliers exterieurs en beton de Hashima animes par familles et linges"
      },
      {
        "driveId": "media/sujets/S-02/S02-08-cour-ecole-petit-potager-toit-immeuble.jpg",
        "r2Url": "media/sujets/S-02/S02-08-cour-ecole-petit-potager-toit-immeuble.jpg",
        "code": "08 · Cour d'ecole",
        "fileName": "S02-08-cour-ecole-petit-potager-toit-immeuble.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cour d'ecole et petit potager sur le toit d'un immeuble de neuf etages",
        "labelEn": "Cour d'ecole et petit potager sur le toit d'un immeuble de neuf etages"
      },
      {
        "driveId": "media/sujets/S-02/S02-09-silence-mineral-hashima-apres-1974-facad.jpg",
        "r2Url": "media/sujets/S-02/S02-09-silence-mineral-hashima-apres-1974-facad.jpg",
        "code": "09 · Facades de beton",
        "fileName": "S02-09-silence-mineral-hashima-apres-1974-facad.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Silence mineral de Hashima apres 1974 : facades de beton face a la mer",
        "labelEn": "Silence mineral de Hashima apres 1974 : facades de beton face a la mer"
      },
      {
        "driveId": "media/sujets/S-02/S02-10-repas-familial-1963-logement-tatamis-has.jpg",
        "r2Url": "media/sujets/S-02/S02-10-repas-familial-1963-logement-tatamis-has.jpg",
        "code": "10 · Repas familial",
        "fileName": "S02-10-repas-familial-1963-logement-tatamis-has.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas familial de 1963 dans un logement en tatamis de Hashima",
        "labelEn": "Repas familial de 1963 dans un logement en tatamis de Hashima"
      }
    ],
    "code": "S-02",
    "title": "Hashima",
    "collection": "Lieux oubliés & Villages abandonnés",
    "themeKey": "forgotten",
    "question": "Comment organisait-on la vie quotidienne sur une île industrielle aussi compacte ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Japon",
    "approach": "Suivre un trajet du logement aux lieux de travail et de vie collective à Hashima.",
    "site": "Île d'Hashima (Gunkanjima), baie de Nagasaki, Japon",
    "mapPlan": "Mer du Japon → baie de Nagasaki → silhouette de cuirassé de l'îlot fortifié d'Hashima",
    "howTo": "Organisation d'une cité-forteresse industrielle : digues anti-typhons, puits de mine descendant à 1 000 m sous l'océan et immeubles en béton armé parmi les plus denses du monde",
    "lat": 32.628,
    "lon": 129.738,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-68/S68-01-meules-foin-rotation-triennale-champs-au.jpg",
        "r2Url": "media/sujets/S-68/S68-01-meules-foin-rotation-triennale-champs-au.jpg",
        "code": "01 · ★ Meules de foin",
        "fileName": "S68-01-meules-foin-rotation-triennale-champs-au.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Meules de foin et rotation triennale des champs autour du village",
        "labelEn": "Meules de foin et rotation triennale des champs autour du village"
      },
      {
        "driveId": "media/sujets/S-68/S68-02-crue-fertile-nil-deposant-limon-noir.jpg",
        "r2Url": "media/sujets/S-68/S68-02-crue-fertile-nil-deposant-limon-noir.jpg",
        "code": "02 · Crue fertile",
        "fileName": "S68-02-crue-fertile-nil-deposant-limon-noir.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Crue fertile du Nil deposant le limon noir sur les parcelles endiguees",
        "labelEn": "Crue fertile du Nil deposant le limon noir sur les parcelles endiguees"
      },
      {
        "driveId": "media/sujets/S-68/S68-03-laboureur-egyptien-guidant-araire-bois-t.jpg",
        "r2Url": "media/sujets/S-68/S68-03-laboureur-egyptien-guidant-araire-bois-t.jpg",
        "code": "03 · Laboureur egyptien.",
        "fileName": "S68-03-laboureur-egyptien-guidant-araire-bois-t.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Laboureur egyptien guidant un araire en bois tire par deux vaches",
        "labelEn": "Laboureur egyptien guidant un araire en bois tire par deux vaches"
      },
      {
        "driveId": "media/sujets/S-68/S68-04-moisson-orge-egypte-antique-faucille-boi.jpg",
        "r2Url": "media/sujets/S-68/S68-04-moisson-orge-egypte-antique-faucille-boi.jpg",
        "code": "04 · Moisson de l'orge",
        "fileName": "S68-04-moisson-orge-egypte-antique-faucille-boi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moisson de l'orge en Egypte antique a la faucille de bois garnie de silex",
        "labelEn": "Moisson de l'orge en Egypte antique a la faucille de bois garnie de silex"
      },
      {
        "driveId": "media/sujets/S-68/S68-05-laboureur-medieval-ouvrant-sol-lourd-cha.jpg",
        "r2Url": "media/sujets/S-68/S68-05-laboureur-medieval-ouvrant-sol-lourd-cha.jpg",
        "code": "05 · Laboureur medieval.",
        "fileName": "S68-05-laboureur-medieval-ouvrant-sol-lourd-cha.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Laboureur medieval ouvrant un sol lourd a la charrue a roues et versoir",
        "labelEn": "Laboureur medieval ouvrant un sol lourd a la charrue a roues et versoir"
      },
      {
        "driveId": "media/sujets/S-68/S68-06-semailles-volee-depuis-tablier-lin-sillo.jpg",
        "r2Url": "media/sujets/S-68/S68-06-semailles-volee-depuis-tablier-lin-sillo.jpg",
        "code": "06 · Semailles",
        "fileName": "S68-06-semailles-volee-depuis-tablier-lin-sillo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Semailles a la volee depuis un tablier de lin sur les sillons frais",
        "labelEn": "Semailles a la volee depuis un tablier de lin sur les sillons frais"
      },
      {
        "driveId": "media/sujets/S-68/S68-07-fauchage-bles-ete-faucille-fer-liage.jpg",
        "r2Url": "media/sujets/S-68/S68-07-fauchage-bles-ete-faucille-fer-liage.jpg",
        "code": "07 · Fauchage des bles",
        "fileName": "S68-07-fauchage-bles-ete-faucille-fer-liage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fauchage des bles d'ete a la faucille de fer et liage des gerbes",
        "labelEn": "Fauchage des bles d'ete a la faucille de fer et liage des gerbes"
      },
      {
        "driveId": "media/sujets/S-68/S68-08-battage-gerbes-fleau-articule-bois-aire.jpg",
        "r2Url": "media/sujets/S-68/S68-08-battage-gerbes-fleau-articule-bois-aire.jpg",
        "code": "08 · Battage des gerbes",
        "fileName": "S68-08-battage-gerbes-fleau-articule-bois-aire.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Battage des gerbes au fleau articule en bois sur l'aire de la grange",
        "labelEn": "Battage des gerbes au fleau articule en bois sur l'aire de la grange"
      },
      {
        "driveId": "media/sujets/S-68/S68-09-vannage-grain-grand-van-osier-courant.jpg",
        "r2Url": "media/sujets/S-68/S68-09-vannage-grain-grand-van-osier-courant.jpg",
        "code": "09 · Vannage du grain",
        "fileName": "S68-09-vannage-grain-grand-van-osier-courant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vannage du grain au grand van d'osier dans le courant d'air",
        "labelEn": "Vannage du grain au grand van d'osier dans le courant d'air"
      },
      {
        "driveId": "media/sujets/S-68/S68-10-soc-fer-forge-faucille-fleau-bois.jpg",
        "r2Url": "media/sujets/S-68/S68-10-soc-fer-forge-faucille-fleau-bois.jpg",
        "code": "10 · Soc en fer",
        "fileName": "S68-10-soc-fer-forge-faucille-fleau-bois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Soc en fer forge, faucille, fleau en bois et gerbe de ble ancien",
        "labelEn": "Soc en fer forge, faucille, fleau en bois et gerbe de ble ancien"
      }
    ],
    "code": "S-68",
    "title": "Agriculture",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Quelle surface et combien de travail fallait-il pour nourrir une famille ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Vallée du Nil et Europe préindustrielle, périodes à préciser",
    "approach": "Mettre deux parcelles à l’échelle et comparer le calendrier des travaux.",
    "site": "Bassin parisien et vallée du Nil égyptienne, France / Égypte",
    "mapPlan": "Plaine céréalière européenne (assolement triennal) vs vallée inondable du Nil",
    "howTo": "Calcul de subsistance vivrière : rendement grain/semence de 4 pour 1, surface arable nécessaire de 4 à 5 hectares par ménage et calendrier des corvées agricoles",
    "lat": 25.687,
    "lon": 32.639,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-64/S64-01-boulangerie-romaine-pistrinum-meules-sab.jpg",
        "r2Url": "media/sujets/S-64/S64-01-boulangerie-romaine-pistrinum-meules-sab.jpg",
        "code": "01 · ★ Meules sabliers",
        "fileName": "S64-01-boulangerie-romaine-pistrinum-meules-sab.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulangerie romaine pistrinum : meules sabliers en basalte et four en brique",
        "labelEn": "Boulangerie romaine pistrinum : meules sabliers en basalte et four en brique"
      },
      {
        "driveId": "media/sujets/S-64/S64-02-boulanger-romain-enfournant-pains-ronds.jpg",
        "r2Url": "media/sujets/S-64/S64-02-boulanger-romain-enfournant-pains-ronds.jpg",
        "code": "02 · Boulanger romain e.",
        "fileName": "S64-02-boulanger-romain-enfournant-pains-ronds.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulanger romain enfournant des pains ronds incises panis quadratus",
        "labelEn": "Boulanger romain enfournant des pains ronds incises panis quadratus"
      },
      {
        "driveId": "media/sujets/S-64/S64-03-comptoir-chaud-thermopolium-incruste-mar.jpg",
        "r2Url": "media/sujets/S-64/S64-03-comptoir-chaud-thermopolium-incruste-mar.jpg",
        "code": "03 · Comptoir chaud the.",
        "fileName": "S64-03-comptoir-chaud-thermopolium-incruste-mar.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Comptoir chaud thermopolium incruste de marbre servant lentilles et olives",
        "labelEn": "Comptoir chaud thermopolium incruste de marbre servant lentilles et olives"
      },
      {
        "driveId": "media/sujets/S-64/S64-04-amphores-garum-huile-olive-grain-alignee.jpg",
        "r2Url": "media/sujets/S-64/S64-04-amphores-garum-huile-olive-grain-alignee.jpg",
        "code": "04 · Amphores de garum,",
        "fileName": "S64-04-amphores-garum-huile-olive-grain-alignee.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Amphores de garum, huile d'olive et grain alignees dans un cellier",
        "labelEn": "Amphores de garum, huile d'olive et grain alignees dans un cellier"
      },
      {
        "driveId": "media/sujets/S-64/S64-05-grande-cuisine-pierre-1450-atre-cremaill.jpg",
        "r2Url": "media/sujets/S-64/S64-05-grande-cuisine-pierre-1450-atre-cremaill.jpg",
        "code": "05 · Atre, cremaillere",
        "fileName": "S64-05-grande-cuisine-pierre-1450-atre-cremaill.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande cuisine en pierre de 1450 : atre, cremaillere en fer et chaudron",
        "labelEn": "Grande cuisine en pierre de 1450 : atre, cremaillere en fer et chaudron"
      },
      {
        "driveId": "media/sujets/S-64/S64-06-preparation-pate-croute-broyage-epices-m.jpg",
        "r2Url": "media/sujets/S-64/S64-06-preparation-pate-croute-broyage-epices-m.jpg",
        "code": "06 · Preparation d'un p.",
        "fileName": "S64-06-preparation-pate-croute-broyage-epices-m.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Preparation d'un pate en croute et broyage d'epices au mortier de pierre",
        "labelEn": "Preparation d'un pate en croute et broyage d'epices au mortier de pierre"
      },
      {
        "driveId": "media/sujets/S-64/S64-07-saloir-chene-quartiers-lard-fumes-suspen.jpg",
        "r2Url": "media/sujets/S-64/S64-07-saloir-chene-quartiers-lard-fumes-suspen.jpg",
        "code": "07 · Saloir en chene",
        "fileName": "S64-07-saloir-chene-quartiers-lard-fumes-suspen.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Saloir en chene et quartiers de lard fumes suspendus sous les poutres",
        "labelEn": "Saloir en chene et quartiers de lard fumes suspendus sous les poutres"
      },
      {
        "driveId": "media/sujets/S-64/S64-08-cuisson-miches-seigle-four-banal-voute.jpg",
        "r2Url": "media/sujets/S-64/S64-08-cuisson-miches-seigle-four-banal-voute.jpg",
        "code": "08 · Cuisson des miches",
        "fileName": "S64-08-cuisson-miches-seigle-four-banal-voute.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisson des miches de seigle dans un four banal voute en pierre",
        "labelEn": "Cuisson des miches de seigle dans un four banal voute en pierre"
      },
      {
        "driveId": "media/sujets/S-64/S64-09-repas-paysan-xve-siecle-soupe-pois.jpg",
        "r2Url": "media/sujets/S-64/S64-09-repas-paysan-xve-siecle-soupe-pois.jpg",
        "code": "09 · Repas paysan",
        "fileName": "S64-09-repas-paysan-xve-siecle-soupe-pois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas paysan du XVe siecle : soupe de pois sur tranchoirs de pain bis",
        "labelEn": "Repas paysan du XVe siecle : soupe de pois sur tranchoirs de pain bis"
      },
      {
        "driveId": "media/sujets/S-64/S64-10-poterie-culinaire-vernissee-louche-bois.jpg",
        "r2Url": "media/sujets/S-64/S64-10-poterie-culinaire-vernissee-louche-bois.jpg",
        "code": "10 · Poterie culinaire.",
        "fileName": "S64-10-poterie-culinaire-vernissee-louche-bois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Poterie culinaire vernissee, louche en bois et pain au levain sur table",
        "labelEn": "Poterie culinaire vernissee, louche en bois et pain au levain sur table"
      }
    ],
    "code": "S-64",
    "title": "Alimentation",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Que pouvait acheter et manger un ménage ordinaire en une journée ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Exemples à choisir entre Rome antique et ville européenne moderne",
    "approach": "Recomposer deux paniers et les comparer en part du salaire, à l’oral ou en classe.",
    "site": "Cités romaines et quartiers populaires de Paris au XVIIIe s., Italie / France",
    "mapPlan": "Bassin méditerranéen antique vs ceinture maraîchère de Paris d'Ancien Régime",
    "howTo": "Décomposition du panier nourricier : part du pain (1 kg/jour/adulte représentant 60 % des calories), légumineuses, huile/saindoux et part des revenus consacrée à la nourriture",
    "lat": 41.89,
    "lon": 12.485,
    "linkedPlaceId": null,
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-65/S65-01-coupe-architecturale-comparee-deperditio.jpg",
        "r2Url": "media/sujets/S-65/S65-01-coupe-architecturale-comparee-deperditio.jpg",
        "code": "01 · Déperdition d'un â.",
        "fileName": "S65-01-coupe-architecturale-comparee-deperditio.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe architecturale comparée : déperdition d'un âtre ouvert médiéval face aux chicanes d'un Kachelofen",
        "labelEn": "Coupe architecturale comparée : déperdition d'un âtre ouvert médiéval face aux chicanes d'un Kachelofen"
      },
      {
        "driveId": "media/sujets/S-65/S65-02-artisans-batisseurs-uvre-chauffage-selon.jpg",
        "r2Url": "media/sujets/S-65/S65-02-artisans-batisseurs-uvre-chauffage-selon.jpg",
        "code": "02 · Artisans et bâtiss.",
        "fileName": "S65-02-artisans-batisseurs-uvre-chauffage-selon.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Chauffage selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Chauffage selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-65/S65-03-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/S-65/S65-03-acheminement-materiaux-moyens-transport.jpg",
        "code": "03 · Acheminement des m.",
        "fileName": "S65-03-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Chauffage",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Chauffage"
      },
      {
        "driveId": "media/sujets/S-65/S65-04-mains-artisans-outillage-authentique-mat.jpg",
        "r2Url": "media/sujets/S-65/S65-04-mains-artisans-outillage-authentique-mat.jpg",
        "code": "04 · Mains d'artisans.",
        "fileName": "S65-04-mains-artisans-outillage-authentique-mat.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mains d'artisans, outillage authentique et matière première de Chauffage",
        "labelEn": "Mains d'artisans, outillage authentique et matière première de Chauffage"
      },
      {
        "driveId": "media/sujets/S-65/S65-05-abattage-fendage-coin-fer-charroi-steres.jpg",
        "r2Url": "media/sujets/S-65/S65-05-abattage-fendage-coin-fer-charroi-steres.jpg",
        "code": "05 · ★ Abattage, fendage",
        "fileName": "S65-05-abattage-fendage-coin-fer-charroi-steres.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Abattage, fendage au coin de fer et charroi des stères de bois sur traîneau à bœufs (XVe s.)",
        "labelEn": "Abattage, fendage au coin de fer et charroi des stères de bois sur traîneau à bœufs (XVe s.)"
      },
      {
        "driveId": "media/sujets/S-65/S65-06-hauteur-yeux-habitant-decouvrant-chauffa.jpg",
        "r2Url": "media/sujets/S-65/S65-06-hauteur-yeux-habitant-decouvrant-chauffa.jpg",
        "code": "06 · Chauffage en pleine",
        "fileName": "S65-06-hauteur-yeux-habitant-decouvrant-chauffa.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Chauffage en pleine vie (Europe du Nord, Moyen Âge et XIXe siècle)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Chauffage en pleine vie (Europe du Nord, Moyen Âge et XIXe siècle)"
      },
      {
        "driveId": "media/sujets/S-65/S65-07-foyer-central-ouvert-cheminee-maison-hal.jpg",
        "r2Url": "media/sujets/S-65/S65-07-foyer-central-ouvert-cheminee-maison-hal.jpg",
        "code": "07 · Foyer central ouve.",
        "fileName": "S65-07-foyer-central-ouvert-cheminee-maison-hal.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foyer central ouvert sans cheminée dans une maison-halle à charpente de chêne (v. 1400)",
        "labelEn": "Foyer central ouvert sans cheminée dans une maison-halle à charpente de chêne (v. 1400)"
      },
      {
        "driveId": "media/sujets/S-65/S65-08-poele-masse-faience-verte-kachelofen-ban.jpg",
        "r2Url": "media/sujets/S-65/S65-08-poele-masse-faience-verte-kachelofen-ban.jpg",
        "code": "08 · Poêle de masse",
        "fileName": "S65-08-poele-masse-faience-verte-kachelofen-ban.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Poêle de masse en faïence verte (Kachelofen) et banc chauffant dans une Stube sans fumée (XVIe s.)",
        "labelEn": "Poêle de masse en faïence verte (Kachelofen) et banc chauffant dans une Stube sans fumée (XVIe s.)"
      },
      {
        "driveId": "media/sujets/S-65/S65-09-ramoneur-herisson-cannes-livraison-bois.jpg",
        "r2Url": "media/sujets/S-65/S65-09-ramoneur-herisson-cannes-livraison-bois.jpg",
        "code": "09 · Ramoneur à hérisson",
        "fileName": "S65-09-ramoneur-herisson-cannes-livraison-bois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ramoneur à hérisson de cannes et livraison de bois et charbon dans une rue d'hiver (v. 1860)",
        "labelEn": "Ramoneur à hérisson de cannes et livraison de bois et charbon dans une rue d'hiver (v. 1860)"
      },
      {
        "driveId": "media/sujets/S-65/S65-10-generations-reunies-chauffage-aine-mere.jpg",
        "r2Url": "media/sujets/S-65/S65-10-generations-reunies-chauffage-aine-mere.jpg",
        "code": "10 · Aîné, mère enceint.",
        "fileName": "S65-10-generations-reunies-chauffage-aine-mere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Chauffage : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Chauffage : aîné, mère enceinte, bébé emmailloté et enfants"
      }
    ],
    "code": "S-65",
    "title": "Chauffage",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Combien de travail fallait-il pour garder une pièce chaude ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Europe du Nord, Moyen Âge et XIXe siècle",
    "approach": "Suivre bois, foyer et fumée en coupe puis comparer chaleur utile et ventilation.",
    "site": "Maisons à colombages d'Allemagne et d'Angleterre, Moyen Âge et XIXe siècle",
    "mapPlan": "Bassins forestiers d'Europe du Nord → villes médiévales et faubourgs",
    "howTo": "Bilan thermique d'un foyer : rendement de 10 % d'une cheminée ouverte médiévale exigeant 15 à 20 stères de bois par an vs introduction des poêles en faïence fermés",
    "lat": 51.507,
    "lon": -0.127,
    "linkedPlaceId": null,
    "baseHearts": 29
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-72/S72-01-artisans-batisseurs-uvre-conservation-al.jpg",
        "r2Url": "media/sujets/S-72/S72-01-artisans-batisseurs-uvre-conservation-al.jpg",
        "code": "01 · Artisans et bâtiss.",
        "fileName": "S72-01-artisans-batisseurs-uvre-conservation-al.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Conservation des aliments selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Conservation des aliments selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-72/S72-02-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/S-72/S72-02-acheminement-materiaux-moyens-transport.jpg",
        "code": "02 · Acheminement des m.",
        "fileName": "S72-02-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Conservation des aliments",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Conservation des aliments"
      },
      {
        "driveId": "media/sujets/S-72/S72-03-mains-artisans-outillage-authentique-mat.jpg",
        "r2Url": "media/sujets/S-72/S72-03-mains-artisans-outillage-authentique-mat.jpg",
        "code": "03 · Mains d'artisans.",
        "fileName": "S72-03-mains-artisans-outillage-authentique-mat.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mains d'artisans, outillage authentique et matière première de Conservation des aliments",
        "labelEn": "Mains d'artisans, outillage authentique et matière première de Conservation des aliments"
      },
      {
        "driveId": "media/sujets/S-72/S72-04-peche-ligne-habillage-morue-pont-terre.jpg",
        "r2Url": "media/sujets/S-72/S72-04-peche-ligne-habillage-morue-pont-terre.jpg",
        "code": "04 · ★ Pêche",
        "fileName": "S72-04-peche-ligne-habillage-morue-pont-terre.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pêche à la ligne et habillage de la morue sur le pont d'un terre-neuvas au Grand Banc (v. 1765)",
        "labelEn": "Pêche à la ligne et habillage de la morue sur le pont d'un terre-neuvas au Grand Banc (v. 1765)"
      },
      {
        "driveId": "media/sujets/S-72/S72-05-hauteur-yeux-habitant-decouvrant-conserv.jpg",
        "r2Url": "media/sujets/S-72/S72-05-hauteur-yeux-habitant-decouvrant-conserv.jpg",
        "code": "05 · Conservation des a.",
        "fileName": "S72-05-hauteur-yeux-habitant-decouvrant-conserv.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Conservation des aliments en pleine vie (Atlantique nord, époque moderne et XXe siècle)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Conservation des aliments en pleine vie (Atlantique nord, époque moderne et XXe siècle)"
      },
      {
        "driveId": "media/sujets/S-72/S72-06-salage-vert-morue-lits-epais-sel.jpg",
        "r2Url": "media/sujets/S-72/S72-06-salage-vert-morue-lits-epais-sel.jpg",
        "code": "06 · Salage en vert",
        "fileName": "S72-06-salage-vert-morue-lits-epais-sel.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salage en vert de la morue par lits épais de sel marin dans la cale d'un navire morutier (XVIIIe s.)",
        "labelEn": "Salage en vert de la morue par lits épais de sel marin dans la cale d'un navire morutier (XVIIIe s.)"
      },
      {
        "driveId": "media/sujets/S-72/S72-07-sechage-vent-morue-salee-graves-galets.jpg",
        "r2Url": "media/sujets/S-72/S72-07-sechage-vent-morue-salee-graves-galets.jpg",
        "code": "07 · Séchage au vent",
        "fileName": "S72-07-sechage-vent-morue-salee-graves-galets.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Séchage au vent de la morue salée sur les graves de galets et vigneaux de Terre-Neuve (v. 1770)",
        "labelEn": "Séchage au vent de la morue salée sur les graves de galets et vigneaux de Terre-Neuve (v. 1770)"
      },
      {
        "driveId": "media/sujets/S-72/S72-08-debarquement-balles-morue-seche-pesee-se.jpg",
        "r2Url": "media/sujets/S-72/S72-08-debarquement-balles-morue-seche-pesee-se.jpg",
        "code": "08 · Débarquement des b.",
        "fileName": "S72-08-debarquement-balles-morue-seche-pesee-se.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Débarquement des balles de morue sèche et pesée du sel sur les quais de Saint-Malo (v. 1770)",
        "labelEn": "Débarquement des balles de morue sèche et pesée du sel sur les quais de Saint-Malo (v. 1770)"
      },
      {
        "driveId": "media/sujets/S-72/S72-09-mise-caisses-glacees-chambre-froide-port.jpg",
        "r2Url": "media/sujets/S-72/S72-09-mise-caisses-glacees-chambre-froide-port.jpg",
        "code": "09 · Mise en caisses",
        "fileName": "S72-09-mise-caisses-glacees-chambre-froide-port.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mise en caisses glacées et chambre froide portuaire face à un chalutier de l'Atlantique Nord (v. 1955)",
        "labelEn": "Mise en caisses glacées et chambre froide portuaire face à un chalutier de l'Atlantique Nord (v. 1955)"
      },
      {
        "driveId": "media/sujets/S-72/S72-10-generations-reunies-conservation-aliment.jpg",
        "r2Url": "media/sujets/S-72/S72-10-generations-reunies-conservation-aliment.jpg",
        "code": "10 · Aîné, mère enceint.",
        "fileName": "S72-10-generations-reunies-conservation-aliment.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Conservation des aliments : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Conservation des aliments : aîné, mère enceinte, bébé emmailloté et enfants"
      }
    ],
    "code": "S-72",
    "title": "Conservation des aliments",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Comment garder un aliment plusieurs mois avec les moyens d’une époque ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Atlantique nord, époque moderne et XXe siècle",
    "approach": "Suivre le poisson du débarquement à la table dans deux filières, salage et froid.",
    "site": "Bancs de Terre-Neuve et ports de Bretagne / Normandie, Canada / France",
    "mapPlan": "Grands Bancs de l'Atlantique Nord → ports morutiers de Saint-Malo et Granville",
    "howTo": "Chaîne du salage : habillage de la morue sur le pont, égouttage et enfouissement sous couches de sel dans la cale pour empêcher l'oxydation bactérienne durant des mois",
    "lat": 47.561,
    "lon": -52.712,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-66/S66-01-allumeur-reverberes-tricorne-hissant-sa.jpg",
        "r2Url": "media/sujets/S-66/S66-01-allumeur-reverberes-tricorne-hissant-sa.jpg",
        "code": "01 · Allumeur de reverb.",
        "fileName": "S66-01-allumeur-reverberes-tricorne-hissant-sa.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Allumeur de reverberes en tricorne hissant sa lanterne au crepuscule",
        "labelEn": "Allumeur de reverberes en tricorne hissant sa lanterne au crepuscule"
      },
      {
        "driveId": "media/sujets/S-66/S66-02-atelier-romain-moulant-lampes-huile-terr.jpg",
        "r2Url": "media/sujets/S-66/S66-02-atelier-romain-moulant-lampes-huile-terr.jpg",
        "code": "02 · ★ Atelier romain m.",
        "fileName": "S66-02-atelier-romain-moulant-lampes-huile-terr.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier romain moulant des lampes a huile en terre cuite a bec",
        "labelEn": "Atelier romain moulant des lampes a huile en terre cuite a bec"
      },
      {
        "driveId": "media/sujets/S-66/S66-03-remplissage-lampe-bronze-huile-olive-mec.jpg",
        "r2Url": "media/sujets/S-66/S66-03-remplissage-lampe-bronze-huile-olive-mec.jpg",
        "code": "03 · Remplissage d'une.",
        "fileName": "S66-03-remplissage-lampe-bronze-huile-olive-mec.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Remplissage d'une lampe en bronze a l'huile d'olive et meche de lin",
        "labelEn": "Remplissage d'une lampe en bronze a l'huile d'olive et meche de lin"
      },
      {
        "driveId": "media/sujets/S-66/S66-04-torche-resineuse-fer-forge-eclairant-cou.jpg",
        "r2Url": "media/sujets/S-66/S66-04-torche-resineuse-fer-forge-eclairant-cou.jpg",
        "code": "04 · Torche resineuse",
        "fileName": "S66-04-torche-resineuse-fer-forge-eclairant-cou.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Torche resineuse en fer forge eclairant une cour de pierre medievale",
        "labelEn": "Torche resineuse en fer forge eclairant une cour de pierre medievale"
      },
      {
        "driveId": "media/sujets/S-66/S66-05-artisan-chandelier-trempant-meches-coton.jpg",
        "r2Url": "media/sujets/S-66/S66-05-artisan-chandelier-trempant-meches-coton.jpg",
        "code": "05 · Artisan chandelier.",
        "fileName": "S66-05-artisan-chandelier-trempant-meches-coton.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisan chandelier trempant des meches de coton dans le suif fondu",
        "labelEn": "Artisan chandelier trempant des meches de coton dans le suif fondu"
      },
      {
        "driveId": "media/sujets/S-66/S66-06-cire-abeille-coulee-cuillere-cierges-ate.jpg",
        "r2Url": "media/sujets/S-66/S66-06-cire-abeille-coulee-cuillere-cierges-ate.jpg",
        "code": "06 · Cire d'abeille cou.",
        "fileName": "S66-06-cire-abeille-coulee-cuillere-cierges-ate.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cire d'abeille coulee a la cuillere sur des cierges dans un atelier",
        "labelEn": "Cire d'abeille coulee a la cuillere sur des cierges dans un atelier"
      },
      {
        "driveId": "media/sujets/S-66/S66-07-lecture-soir-chandelle-mouchettes-laiton.jpg",
        "r2Url": "media/sujets/S-66/S66-07-lecture-soir-chandelle-mouchettes-laiton.jpg",
        "code": "07 · Lecture du soir",
        "fileName": "S66-07-lecture-soir-chandelle-mouchettes-laiton.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lecture du soir a la chandelle avec mouchettes en laiton sur bureau",
        "labelEn": "Lecture du soir a la chandelle avec mouchettes en laiton sur bureau"
      },
      {
        "driveId": "media/sujets/S-66/S66-08-installation-reverbere-huile-reflecteur.jpg",
        "r2Url": "media/sujets/S-66/S66-08-installation-reverbere-huile-reflecteur.jpg",
        "code": "08 · Installation d'un.",
        "fileName": "S66-08-installation-reverbere-huile-reflecteur.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Installation d'un reverbere a huile et reflecteur argente a Paris (1765)",
        "labelEn": "Installation d'un reverbere a huile et reflecteur argente a Paris (1765)"
      },
      {
        "driveId": "media/sujets/S-66/S66-09-veillee-paysanne-coin-atre-eclairee-lamp.jpg",
        "r2Url": "media/sujets/S-66/S66-09-veillee-paysanne-coin-atre-eclairee-lamp.jpg",
        "code": "09 · Veillee paysanne",
        "fileName": "S66-09-veillee-paysanne-coin-atre-eclairee-lamp.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Veillee paysanne au coin de l'atre eclairee d'une lampe a graisse",
        "labelEn": "Veillee paysanne au coin de l'atre eclairee d'une lampe a graisse"
      },
      {
        "driveId": "media/sujets/S-66/S66-10-evolution-table-bois-lampe-argile-bougeo.jpg",
        "r2Url": "media/sujets/S-66/S66-10-evolution-table-bois-lampe-argile-bougeo.jpg",
        "code": "10 · Lampe en argile,",
        "fileName": "S66-10-evolution-table-bois-lampe-argile-bougeo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Evolution sur table de bois : lampe en argile, bougeoir et lanterne",
        "labelEn": "Evolution sur table de bois : lampe en argile, bougeoir et lanterne"
      }
    ],
    "code": "S-66",
    "title": "Éclairage",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Combien coûtait une heure de lumière ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Méditerranée antique et ville du XIXe siècle",
    "approach": "Comparer la zone éclairée par lampe à huile et éclairage au gaz pour un même usage.",
    "site": "Rues de Londres et de Paris, de l'Antiquité au XIXe siècle",
    "mapPlan": "Centres urbains européens → réseau des premières canalisations de gaz d'éclairage",
    "howTo": "Physique et coût de la lumière : comparaison d'intensité (bougie de cire, chandelle de suif qui fume, bec de gaz) et temps de travail ouvrier nécessaire pour 1 h d'éclairage",
    "lat": 48.86,
    "lon": 2.34,
    "linkedPlaceId": null,
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-69/S69-01-jeune-apprenti-menuisier-apprenant-rabot.jpg",
        "r2Url": "media/sujets/S-69/S69-01-jeune-apprenti-menuisier-apprenant-rabot.jpg",
        "code": "01 · Jeune apprenti men.",
        "fileName": "S69-01-jeune-apprenti-menuisier-apprenant-rabot.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Jeune apprenti menuisier apprenant le rabot a main a l'etabli",
        "labelEn": "Jeune apprenti menuisier apprenant le rabot a main a l'etabli"
      },
      {
        "driveId": "media/sujets/S-69/S69-02-chemin-ecole-villageois-pierre-1820-enfa.jpg",
        "r2Url": "media/sujets/S-69/S69-02-chemin-ecole-villageois-pierre-1820-enfa.jpg",
        "code": "02 · ★ Enfants en sabots",
        "fileName": "S69-02-chemin-ecole-villageois-pierre-1820-enfa.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chemin d'ecole villageois en pierre vers 1820 : enfants en sabots",
        "labelEn": "Chemin d'ecole villageois en pierre vers 1820 : enfants en sabots"
      },
      {
        "driveId": "media/sujets/S-69/S69-03-maitre-ecole-taillant-plume-oie-canif.jpg",
        "r2Url": "media/sujets/S-69/S69-03-maitre-ecole-taillant-plume-oie-canif.jpg",
        "code": "03 · Maitre d'ecole tai.",
        "fileName": "S69-03-maitre-ecole-taillant-plume-oie-canif.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre d'ecole taillant une plume d'oie au canif devant son pupitre",
        "labelEn": "Maitre d'ecole taillant une plume d'oie au canif devant son pupitre"
      },
      {
        "driveId": "media/sujets/S-69/S69-04-bancs-chene-petite-ecole-rurale-ecriture.jpg",
        "r2Url": "media/sujets/S-69/S69-04-bancs-chene-petite-ecole-rurale-ecriture.jpg",
        "code": "04 · Ecriture sur ardoi.",
        "fileName": "S69-04-bancs-chene-petite-ecole-rurale-ecriture.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bancs de chene d'une petite ecole rurale : ecriture sur ardoises",
        "labelEn": "Bancs de chene d'une petite ecole rurale : ecriture sur ardoises"
      },
      {
        "driveId": "media/sujets/S-69/S69-05-gros-plan-abecedaire-imprime-papier-chif.jpg",
        "r2Url": "media/sujets/S-69/S69-05-gros-plan-abecedaire-imprime-papier-chif.jpg",
        "code": "05 · Gros plan",
        "fileName": "S69-05-gros-plan-abecedaire-imprime-papier-chif.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gros plan : abecedaire imprime sur papier chiffon, plume et encrier",
        "labelEn": "Gros plan : abecedaire imprime sur papier chiffon, plume et encrier"
      },
      {
        "driveId": "media/sujets/S-69/S69-06-tableau-noir-chevalet-boulier-bois-calcu.jpg",
        "r2Url": "media/sujets/S-69/S69-06-tableau-noir-chevalet-boulier-bois-calcu.jpg",
        "code": "06 · Tableau noir",
        "fileName": "S69-06-tableau-noir-chevalet-boulier-bois-calcu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tableau noir sur chevalet et boulier en bois pour le calcul",
        "labelEn": "Tableau noir sur chevalet et boulier en bois pour le calcul"
      },
      {
        "driveId": "media/sujets/S-69/S69-07-jeune-fille-apprenant-rouet-couture-lin.jpg",
        "r2Url": "media/sujets/S-69/S69-07-jeune-fille-apprenant-rouet-couture-lin.jpg",
        "code": "07 · Jeune fille appren.",
        "fileName": "S69-07-jeune-fille-apprenant-rouet-couture-lin.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Jeune fille apprenant le rouet et la couture du lin a la lumiere du jour",
        "labelEn": "Jeune fille apprenant le rouet et la couture du lin a la lumiere du jour"
      },
      {
        "driveId": "media/sujets/S-69/S69-08-jeux-enfants-cour-terre-battue-cerceaux.jpg",
        "r2Url": "media/sujets/S-69/S69-08-jeux-enfants-cour-terre-battue-cerceaux.jpg",
        "code": "08 · Cerceaux de bois",
        "fileName": "S69-08-jeux-enfants-cour-terre-battue-cerceaux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Jeux d'enfants dans la cour en terre battue : cerceaux de bois et billes",
        "labelEn": "Jeux d'enfants dans la cour en terre battue : cerceaux de bois et billes"
      },
      {
        "driveId": "media/sujets/S-69/S69-09-lecture-familiale-soir-autour-almanach-c.jpg",
        "r2Url": "media/sujets/S-69/S69-09-lecture-familiale-soir-autour-almanach-c.jpg",
        "code": "09 · Lecture familiale",
        "fileName": "S69-09-lecture-familiale-soir-autour-almanach-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lecture familiale du soir autour d'un almanach colporte pres de l'atre",
        "labelEn": "Lecture familiale du soir autour d'un almanach colporte pres de l'atre"
      },
      {
        "driveId": "media/sujets/S-69/S69-10-pupitre-bois-patine-ardoise-craie-cahier.jpg",
        "r2Url": "media/sujets/S-69/S69-10-pupitre-bois-patine-ardoise-craie-cahier.jpg",
        "code": "10 · Pupitre en bois",
        "fileName": "S69-10-pupitre-bois-patine-ardoise-craie-cahier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pupitre en bois patine, ardoise a craie et cahier calligraphie a la plume",
        "labelEn": "Pupitre en bois patine, ardoise a craie et cahier calligraphie a la plume"
      }
    ],
    "code": "S-69",
    "title": "Enfance et éducation",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Qu’est-ce qui déterminait si un enfant passait la journée à l’école, au travail ou à la maison ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "France rurale et urbaine, XIXe siècle",
    "approach": "Comparer deux emplois du temps à partir de registres et de cahiers.",
    "site": "Villages ruraux et villes manufacturières françaises, XIXe siècle",
    "mapPlan": "France rurale vs bassins textiles du Nord et de Normandie",
    "howTo": "Emploi du temps saisonnier de l'enfant : fréquentation d’instruction intermittente en hiver, garde des troupeaux et moissons en été avant les lois Ferry de 1881–1882",
    "lat": 45.764,
    "lon": 4.835,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-67/S67-01-etuve-urbaine-medievale-baquets-cercles.jpg",
        "r2Url": "media/sujets/S-67/S67-01-etuve-urbaine-medievale-baquets-cercles.jpg",
        "code": "01 · ★ Etuve urbaine me.",
        "fileName": "S67-01-etuve-urbaine-medievale-baquets-cercles.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Etuve urbaine medievale : baquets cercles en chene et vapeur d'herbes",
        "labelEn": "Etuve urbaine medievale : baquets cercles en chene et vapeur d'herbes"
      },
      {
        "driveId": "media/sujets/S-67/S67-02-sol-hypocauste-romain-pilettes-briques-c.jpg",
        "r2Url": "media/sujets/S-67/S67-02-sol-hypocauste-romain-pilettes-briques-c.jpg",
        "code": "02 · Pilettes de briques",
        "fileName": "S67-02-sol-hypocauste-romain-pilettes-briques-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sous-sol d'hypocauste romain : pilettes de briques chauffant les thermes",
        "labelEn": "Sous-sol d'hypocauste romain : pilettes de briques chauffant les thermes"
      },
      {
        "driveId": "media/sujets/S-67/S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg",
        "r2Url": "media/sujets/S-67/S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg",
        "code": "03 · Salle tiede tepida.",
        "fileName": "S67-03-salle-tiede-tepidarium-voutes-enduites-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle tiede tepidarium aux voutes enduites et bassins de marbre",
        "labelEn": "Salle tiede tepidarium aux voutes enduites et bassins de marbre"
      },
      {
        "driveId": "media/sujets/S-67/S67-04-usage-strigile-courbe-bronze-fiole-huile.jpg",
        "r2Url": "media/sujets/S-67/S67-04-usage-strigile-courbe-bronze-fiole-huile.jpg",
        "code": "04 · Usage du strigile",
        "fileName": "S67-04-usage-strigile-courbe-bronze-fiole-huile.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Usage du strigile courbé en bronze et fiole d'huile d'olive aryballos",
        "labelEn": "Usage du strigile courbé en bronze et fiole d'huile d'olive aryballos"
      },
      {
        "driveId": "media/sujets/S-67/S67-05-latrines-publiques-romaines-pierre-rigol.jpg",
        "r2Url": "media/sujets/S-67/S67-05-latrines-publiques-romaines-pierre-rigol.jpg",
        "code": "05 · Latrines publiques.",
        "fileName": "S67-05-latrines-publiques-romaines-pierre-rigol.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Latrines publiques romaines en pierre avec rigole d'eau vive",
        "labelEn": "Latrines publiques romaines en pierre avec rigole d'eau vive"
      },
      {
        "driveId": "media/sujets/S-67/S67-06-cuisson-savon-huile-olive-soude-vegetale.jpg",
        "r2Url": "media/sujets/S-67/S67-06-cuisson-savon-huile-olive-soude-vegetale.jpg",
        "code": "06 · Cuisson du savon",
        "fileName": "S67-06-cuisson-savon-huile-olive-soude-vegetale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisson du savon a l'huile d'olive et soude vegetale en chaudron",
        "labelEn": "Cuisson du savon a l'huile d'olive et soude vegetale en chaudron"
      },
      {
        "driveId": "media/sujets/S-67/S67-07-coulage-lessive-cuvier-bois-travers-drap.jpg",
        "r2Url": "media/sujets/S-67/S67-07-coulage-lessive-cuvier-bois-travers-drap.jpg",
        "code": "07 · Coulage",
        "fileName": "S67-07-coulage-lessive-cuvier-bois-travers-drap.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coulage de la lessive au cuvier de bois a travers un drap de cendre",
        "labelEn": "Coulage de la lessive au cuvier de bois a travers un drap de cendre"
      },
      {
        "driveId": "media/sujets/S-67/S67-08-lavandieres-agenouillees-lavoir-pierre-b.jpg",
        "r2Url": "media/sujets/S-67/S67-08-lavandieres-agenouillees-lavoir-pierre-b.jpg",
        "code": "08 · Lavandieres agenou.",
        "fileName": "S67-08-lavandieres-agenouillees-lavoir-pierre-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lavandieres agenouillees au lavoir de pierre avec battoirs en bois (1750)",
        "labelEn": "Lavandieres agenouillees au lavoir de pierre avec battoirs en bois (1750)"
      },
      {
        "driveId": "media/sujets/S-67/S67-09-sechage-draps-lin-blanc-bord-riviere.jpg",
        "r2Url": "media/sujets/S-67/S67-09-sechage-draps-lin-blanc-bord-riviere.jpg",
        "code": "09 · Sechage des draps",
        "fileName": "S67-09-sechage-draps-lin-blanc-bord-riviere.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sechage des draps de lin blanc sur les pres au bord de la riviere",
        "labelEn": "Sechage des draps de lin blanc sur les pres au bord de la riviere"
      },
      {
        "driveId": "media/sujets/S-67/S67-10-broc-bassin-aiguiere-etain-pain-savon.jpg",
        "r2Url": "media/sujets/S-67/S67-10-broc-bassin-aiguiere-etain-pain-savon.jpg",
        "code": "10 · Broc et bassin",
        "fileName": "S67-10-broc-bassin-aiguiere-etain-pain-savon.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Broc et bassin d'aiguiere en etain avec pain de savon sur coffre",
        "labelEn": "Broc et bassin d'aiguiere en etain avec pain de savon sur coffre"
      }
    ],
    "code": "S-67",
    "title": "Hygiène",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Comment les habitants obtenaient-ils l’eau nécessaire pour se laver ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Rome antique et villes européennes du XIXe siècle",
    "approach": "Suivre le même geste en deux lieux, comparer accès et distance de portage.",
    "site": "Thermes de Caracalla à Rome et lavoirs publics de Paris / Londres, Italie / France",
    "mapPlan": "Réseau des aqueducs de Rome antique vs réseau de fontaines publiques du Paris de 1850",
    "howTo": "Effort physique d'accès à l'eau : 20 litres d'eau quotidienne portée à dos d'homme par escalier vs bassins collectifs des thermes romains alimentés en continu",
    "lat": 41.879,
    "lon": 12.492,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-71/S71-01-cadran-solaire-portatif-laiton-sablier-a.jpg",
        "r2Url": "media/sujets/S-71/S71-01-cadran-solaire-portatif-laiton-sablier-a.jpg",
        "code": "01 · Cadran solaire por.",
        "fileName": "S71-01-cadran-solaire-portatif-laiton-sablier-a.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cadran solaire portatif en laiton, sablier ancien et rouages sur etabli",
        "labelEn": "Cadran solaire portatif en laiton, sablier ancien et rouages sur etabli"
      },
      {
        "driveId": "media/sujets/S-71/S71-02-forgeron-horloger-xive-siecle-ajustant-g.jpg",
        "r2Url": "media/sujets/S-71/S71-02-forgeron-horloger-xive-siecle-ajustant-g.jpg",
        "code": "02 · ★ Forgeron-horloge.",
        "fileName": "S71-02-forgeron-horloger-xive-siecle-ajustant-g.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgeron-horloger du XIVe siecle ajustant une grande roue dentee en fer",
        "labelEn": "Forgeron-horloger du XIVe siecle ajustant une grande roue dentee en fer"
      },
      {
        "driveId": "media/sujets/S-71/S71-03-cadran-solaire-canonial-grave-mur-calcai.jpg",
        "r2Url": "media/sujets/S-71/S71-03-cadran-solaire-canonial-grave-mur-calcai.jpg",
        "code": "03 · Cadran solaire can.",
        "fileName": "S71-03-cadran-solaire-canonial-grave-mur-calcai.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cadran solaire canonial grave sur le mur calcaire d'une abbaye medievale",
        "labelEn": "Cadran solaire canonial grave sur le mur calcaire d'une abbaye medievale"
      },
      {
        "driveId": "media/sujets/S-71/S71-04-moine-reglant-clepsydre-cloche-heures-cl.jpg",
        "r2Url": "media/sujets/S-71/S71-04-moine-reglant-clepsydre-cloche-heures-cl.jpg",
        "code": "04 · Moine reglant",
        "fileName": "S71-04-moine-reglant-clepsydre-cloche-heures-cl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moine reglant une clepsydre et une cloche d'heures dans un cloitre",
        "labelEn": "Moine reglant une clepsydre et une cloche d'heures dans un cloitre"
      },
      {
        "driveId": "media/sujets/S-71/S71-05-souffleur-verre-scellant-sablier-marine.jpg",
        "r2Url": "media/sujets/S-71/S71-05-souffleur-verre-scellant-sablier-marine.jpg",
        "code": "05 · Souffleur de verre",
        "fileName": "S71-05-souffleur-verre-scellant-sablier-marine.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Souffleur de verre scellant un sablier de marine a quatre ampoules",
        "labelEn": "Souffleur de verre scellant un sablier de marine a quatre ampoules"
      },
      {
        "driveId": "media/sujets/S-71/S71-06-mecanisme-medieval-fer-forge-echappement.jpg",
        "r2Url": "media/sujets/S-71/S71-06-mecanisme-medieval-fer-forge-echappement.jpg",
        "code": "06 · Mecanisme medieval",
        "fileName": "S71-06-mecanisme-medieval-fer-forge-echappement.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mecanisme medieval en fer forge a echappement a verge et foliot",
        "labelEn": "Mecanisme medieval en fer forge a echappement a verge et foliot"
      },
      {
        "driveId": "media/sujets/S-71/S71-07-beffroi-gothique-communal-automate-jacqu.jpg",
        "r2Url": "media/sujets/S-71/S71-07-beffroi-gothique-communal-automate-jacqu.jpg",
        "code": "07 · Beffroi gothique c.",
        "fileName": "S71-07-beffroi-gothique-communal-automate-jacqu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Beffroi gothique communal et automate jacquemart frappant la cloche",
        "labelEn": "Beffroi gothique communal et automate jacquemart frappant la cloche"
      },
      {
        "driveId": "media/sujets/S-71/S71-08-atelier-horloger-1660-montage-horloge-pe.jpg",
        "r2Url": "media/sujets/S-71/S71-08-atelier-horloger-1660-montage-horloge-pe.jpg",
        "code": "08 · Atelier d'horloger",
        "fileName": "S71-08-atelier-horloger-1660-montage-horloge-pe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Atelier d'horloger de 1660 : montage d'une horloge a pendule en laiton",
        "labelEn": "Atelier d'horloger de 1660 : montage d'une horloge a pendule en laiton"
      },
      {
        "driveId": "media/sujets/S-71/S71-09-sablier-retourne-cote-compas-bois-pont.jpg",
        "r2Url": "media/sujets/S-71/S71-09-sablier-retourne-cote-compas-bois-pont.jpg",
        "code": "09 · Sablier retourné",
        "fileName": "S71-09-sablier-retourne-cote-compas-bois-pont.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sablier retourné a cote du compas en bois sur le pont d'un voilier",
        "labelEn": "Sablier retourné a cote du compas en bois sur le pont d'un voilier"
      },
      {
        "driveId": "media/sujets/S-71/S71-10-place-marchande-reglee-cadran-seule-aigu.jpg",
        "r2Url": "media/sujets/S-71/S71-10-place-marchande-reglee-cadran-seule-aigu.jpg",
        "code": "10 · Place marchande re.",
        "fileName": "S71-10-place-marchande-reglee-cadran-seule-aigu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Place marchande reglee par le cadran a une seule aiguille du beffroi",
        "labelEn": "Place marchande reglee par le cadran a une seule aiguille du beffroi"
      }
    ],
    "code": "S-71",
    "title": "Mesure du temps",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Pourquoi fallait-il s’accorder sur l’heure pour faire circuler les trains ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Europe, de l’époque médiévale à l’ère ferroviaire",
    "approach": "Faire comparer cadran solaire, heure locale et horaire ferroviaire.",
    "site": "Gares de Londres (Greenwich) et de Paris, Royaume-Uni / France",
    "mapPlan": "Lignes de chemin de fer britanniques (Great Western Railway) et méridien de Greenwich",
    "howTo": "Passage à l'heure unifiée : abandon des heures solaires locales variables d'une ville à l'autre pour l'heure ferroviaire synchronisée par le télégraphe électrique",
    "lat": 51.477,
    "lon": -0.001,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-70/S70-01-pelerins-medievaux-pied-bourdon-bois-fra.jpg",
        "r2Url": "media/sujets/S-70/S70-01-pelerins-medievaux-pied-bourdon-bois-fra.jpg",
        "code": "01 · ★ Pelerins medieva.",
        "fileName": "S70-01-pelerins-medievaux-pied-bourdon-bois-fra.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pelerins medievaux a pied avec bourdon de bois franchissant un pont",
        "labelEn": "Pelerins medievaux a pied avec bourdon de bois franchissant un pont"
      },
      {
        "driveId": "media/sujets/S-70/S70-02-borne-milliaire-romaine-pierre-bord-voie.jpg",
        "r2Url": "media/sujets/S-70/S70-02-borne-milliaire-romaine-pierre-bord-voie.jpg",
        "code": "02 · Borne milliaire ro.",
        "fileName": "S70-02-borne-milliaire-romaine-pierre-bord-voie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Borne milliaire romaine en pierre au bord d'une voie dallee de basalte",
        "labelEn": "Borne milliaire romaine en pierre au bord d'une voie dallee de basalte"
      },
      {
        "driveId": "media/sujets/S-70/S70-03-chariot-voyage-romain-raeda-quatre-roues.jpg",
        "r2Url": "media/sujets/S-70/S70-03-chariot-voyage-romain-raeda-quatre-roues.jpg",
        "code": "03 · Chariot de voyage",
        "fileName": "S70-03-chariot-voyage-romain-raeda-quatre-roues.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chariot de voyage romain raeda a quatre roues cale devant une mansio",
        "labelEn": "Chariot de voyage romain raeda a quatre roues cale devant une mansio"
      },
      {
        "driveId": "media/sujets/S-70/S70-04-cour-relais-poste-1780-changement-attela.jpg",
        "r2Url": "media/sujets/S-70/S70-04-cour-relais-poste-1780-changement-attela.jpg",
        "code": "04 · Changement d'attel.",
        "fileName": "S70-04-cour-relais-poste-1780-changement-attela.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cour d'un relais de poste en 1780 : changement d'attelage des chevaux",
        "labelEn": "Cour d'un relais de poste en 1780 : changement d'attelage des chevaux"
      },
      {
        "driveId": "media/sujets/S-70/S70-05-charron-verifiant-soupentes-cuir-epais-d.jpg",
        "r2Url": "media/sujets/S-70/S70-05-charron-verifiant-soupentes-cuir-epais-d.jpg",
        "code": "05 · Charron verifiant",
        "fileName": "S70-05-charron-verifiant-soupentes-cuir-epais-d.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charron verifiant les soupentes en cuir epais d'une diligence en bois",
        "labelEn": "Charron verifiant les soupentes en cuir epais d'une diligence en bois"
      },
      {
        "driveId": "media/sujets/S-70/S70-06-malles-bombees-cuir-cloute-arrimees-impe.jpg",
        "r2Url": "media/sujets/S-70/S70-06-malles-bombees-cuir-cloute-arrimees-impe.jpg",
        "code": "06 · Malles bombees",
        "fileName": "S70-06-malles-bombees-cuir-cloute-arrimees-impe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Malles bombees en cuir cloute arrimees sur l'imperiale d'une diligence",
        "labelEn": "Malles bombees en cuir cloute arrimees sur l'imperiale d'une diligence"
      },
      {
        "driveId": "media/sujets/S-70/S70-07-diligence-quatre-chevaux-cheminant-route.jpg",
        "r2Url": "media/sujets/S-70/S70-07-diligence-quatre-chevaux-cheminant-route.jpg",
        "code": "07 · Diligence a quatre",
        "fileName": "S70-07-diligence-quatre-chevaux-cheminant-route.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Diligence a quatre chevaux cheminant sur une route empierree Royale",
        "labelEn": "Diligence a quatre chevaux cheminant sur une route empierree Royale"
      },
      {
        "driveId": "media/sujets/S-70/S70-08-coche-eau-bois-hale-chevaux-long.jpg",
        "r2Url": "media/sujets/S-70/S70-08-coche-eau-bois-hale-chevaux-long.jpg",
        "code": "08 · Coche d'eau",
        "fileName": "S70-08-coche-eau-bois-hale-chevaux-long.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coche d'eau en bois hale par des chevaux le long d'un canal en pierre",
        "labelEn": "Coche d'eau en bois hale par des chevaux le long d'un canal en pierre"
      },
      {
        "driveId": "media/sujets/S-70/S70-09-salle-auberge-relais-1780-souper-chaud.jpg",
        "r2Url": "media/sujets/S-70/S70-09-salle-auberge-relais-1780-souper-chaud.jpg",
        "code": "09 · Souper chaud",
        "fileName": "S70-09-salle-auberge-relais-1780-souper-chaud.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle d'auberge de relais en 1780 : souper chaud des voyageurs",
        "labelEn": "Salle d'auberge de relais en 1780 : souper chaud des voyageurs"
      },
      {
        "driveId": "media/sujets/S-70/S70-10-lanterne-diligence-laiton-carte-pliee-ma.jpg",
        "r2Url": "media/sujets/S-70/S70-10-lanterne-diligence-laiton-carte-pliee-ma.jpg",
        "code": "10 · Lanterne de dilige.",
        "fileName": "S70-10-lanterne-diligence-laiton-carte-pliee-ma.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lanterne de diligence en laiton, carte pliee et malle cloutee ancienne",
        "labelEn": "Lanterne de diligence en laiton, carte pliee et malle cloutee ancienne"
      }
    ],
    "code": "S-70",
    "title": "Voyages et déplacements",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Combien de temps fallait-il pour parcourir la même distance ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Europe, époque romaine et début du rail",
    "approach": "Comparer deux trajets, arrêts compris, sur une carte assortie d’une frise.",
    "site": "Voies romaines d'Italie et routes de poste Paris-Lyon, France / Italie",
    "mapPlan": "Itinéraire d'Antonin (monde romain) vs carte des relais de poste de France en 1830",
    "howTo": "Calcul des vitesses et relais : 50 km/jour en diligence avec changement de chevaux tous les 15 km vs révolution de la vitesse ferroviaire réduisant le trajet à 4 heures",
    "lat": 43.769,
    "lon": 11.255,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-80/S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "r2Url": "media/sujets/S-80/S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "code": "01 · Artisans et bâtiss.",
        "fileName": "S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-80/S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "r2Url": "media/sujets/S-80/S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "code": "02 · Caravane de dromad.",
        "fileName": "S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caravane de dromadaires et d'anes livrant poutres d'ilb et chaux devant la porte fortifiee de Shibam",
        "labelEn": "Caravane de dromadaires et d'anes livrant poutres d'ilb et chaux devant la porte fortifiee de Shibam"
      },
      {
        "driveId": "media/sujets/S-80/S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "r2Url": "media/sujets/S-80/S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "code": "03 · Artisans et bâtiss.",
        "fileName": "S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-80/S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "r2Url": "media/sujets/S-80/S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "code": "04 · ★ Maitre macon",
        "fileName": "S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre macon (mu'allim) et marchand hadrami face aux porteurs d'eau dans une ruelle ombragee de Shibam",
        "labelEn": "Maitre macon (mu'allim) et marchand hadrami face aux porteurs d'eau dans une ruelle ombragee de Shibam"
      },
      {
        "driveId": "media/sujets/S-80/S80-05-shibam-implantation-geographique-relief.jpg",
        "r2Url": "media/sujets/S-80/S80-05-shibam-implantation-geographique-relief.jpg",
        "code": "05 · Implantation géogr.",
        "fileName": "S80-05-shibam-implantation-geographique-relief.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Shibam : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-80/S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "r2Url": "media/sujets/S-80/S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "code": "06 · Aine, mere enceint.",
        "fileName": "S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie familiale a l'etage frais d'une maison-tour de Shibam : aine, mere enceinte, bebe et moucharabieh",
        "labelEn": "Vie familiale a l'etage frais d'une maison-tour de Shibam : aine, mere enceinte, bebe et moucharabieh"
      },
      {
        "driveId": "media/sujets/S-80/S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "r2Url": "media/sujets/S-80/S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-80/S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "r2Url": "media/sujets/S-80/S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "code": "08 · Pain plat",
        "fileName": "S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine domestique a Shibam (XVIe s.) : pain plat au four d'argile tannour, dattes et miel de jujubier",
        "labelEn": "Cuisine domestique a Shibam (XVIe s.) : pain plat au four d'argile tannour, dattes et miel de jujubier"
      },
      {
        "driveId": "media/sujets/S-80/S80-09-s-80-scene-vie-materielle-activite.jpg",
        "r2Url": "media/sujets/S-80/S80-09-s-80-scene-vie-materielle-activite.jpg",
        "code": "09 · S-80",
        "fileName": "S80-09-s-80-scene-vie-materielle-activite.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S-80 : Scene de vie materielle et d'activite quotidienne reconstituee a l'epoque",
        "labelEn": "S-80 : Scene de vie materielle et d'activite quotidienne reconstituee a l'epoque"
      },
      {
        "driveId": "media/sujets/S-80/S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "r2Url": "media/sujets/S-80/S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "code": "10 · Vie matérielle, ge.",
        "fileName": "S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      }
    ],
    "code": "S-80",
    "title": "Shibam",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment bâtir des immeubles de sept étages au milieu du désert en utilisant uniquement de la boue, de la paille et de la chaux ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Hadramawt, Yémen, ville fortifiée du XVIe siècle",
    "approach": "Au seizième siècle, dans la vallée de l'Hadramaout au Yémen, la cité fortifiée de Shibam élève près de cinq cents maisons-tours pour protéger ses habitants des crues et des raids.",
    "site": "Shibam",
    "mapPlan": "Situer le wadi et la plaine inondable.",
    "howTo": "Les maîtres maçons moulent des briques de limon et de paille séchées au soleil, affinent l'épaisseur des murs d'étage en étage et scellent les toits d'un enduit blanc étanche à la chaux, la noora.",
    "lat": 15.9269,
    "lon": 48.6267,
    "linkedPlaceId": "shibam",
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-81/S81-01-pueblo-bonito-savoir-faire-technique-out.jpg",
        "r2Url": "media/sujets/S-81/S81-01-pueblo-bonito-savoir-faire-technique-out.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S81-01-pueblo-bonito-savoir-faire-technique-out.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Pueblo Bonito : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-81/S81-02-transport-pied-80-kilometres-colonne-por.jpg",
        "r2Url": "media/sujets/S-81/S81-02-transport-pied-80-kilometres-colonne-por.jpg",
        "code": "02 · Colonne de porteurs",
        "fileName": "S81-02-transport-pied-80-kilometres-colonne-por.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport à pied sur 80 kilomètres : colonne de porteurs chacoans acheminant une grande poutre de pin ponderosa sur une route rectiligne",
        "labelEn": "Transport à pied sur 80 kilomètres : colonne de porteurs chacoans acheminant une grande poutre de pin ponderosa sur une route rectiligne"
      },
      {
        "driveId": "media/sujets/S-81/S81-03-pueblo-bonito-artisans-batisseurs-uvre-m.jpg",
        "r2Url": "media/sujets/S-81/S81-03-pueblo-bonito-artisans-batisseurs-uvre-m.jpg",
        "code": "03 · Artisans et bâtiss.",
        "fileName": "S81-03-pueblo-bonito-artisans-batisseurs-uvre-m.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Pueblo Bonito : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-81/S81-04-maitres-macons-chacoans-assemblant-appar.jpg",
        "r2Url": "media/sujets/S-81/S81-04-maitres-macons-chacoans-assemblant-appar.jpg",
        "code": "04 · ★ Maîtres maçons c.",
        "fileName": "S81-04-maitres-macons-chacoans-assemblant-appar.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maîtres maçons chacoans assemblant l'appareil en fines plaquettes de grès (core-and-veneer) des quatre étages de Pueblo Bonito (v. 1060)",
        "labelEn": "Maîtres maçons chacoans assemblant l'appareil en fines plaquettes de grès (core-and-veneer) des quatre étages de Pueblo Bonito (v. 1060)"
      },
      {
        "driveId": "media/sujets/S-81/S81-05-solstice-ete-chaco-canyon-poignard-lumie.jpg",
        "r2Url": "media/sujets/S-81/S81-05-solstice-ete-chaco-canyon-poignard-lumie.jpg",
        "code": "05 · Le poignard",
        "fileName": "S81-05-solstice-ete-chaco-canyon-poignard-lumie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Solstice d'été à Chaco Canyon : le poignard de lumière solaire traversant le centre exact de la spirale gravée de Fajada Butte",
        "labelEn": "Solstice d'été à Chaco Canyon : le poignard de lumière solaire traversant le centre exact de la spirale gravée de Fajada Butte"
      },
      {
        "driveId": "media/sujets/S-81/S81-06-pueblo-bonito-vie-materielle-gestes-quot.jpg",
        "r2Url": "media/sujets/S-81/S81-06-pueblo-bonito-vie-materielle-gestes-quot.jpg",
        "code": "06 · Vie matérielle, ge.",
        "fileName": "S81-06-pueblo-bonito-vie-materielle-gestes-quot.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Pueblo Bonito : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-81/S81-07-salle-meules-pueblo-bonito-femmes-moulan.jpg",
        "r2Url": "media/sujets/S-81/S81-07-salle-meules-pueblo-bonito-femmes-moulan.jpg",
        "code": "07 · Femmes moulant",
        "fileName": "S81-07-salle-meules-pueblo-bonito-femmes-moulan.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Salle des meules à Pueblo Bonito : femmes moulant le maïs bleu sur trois metates encastrés, haricots tepary, courges et pignons",
        "labelEn": "Salle des meules à Pueblo Bonito : femmes moulant le maïs bleu sur trois metates encastrés, haricots tepary, courges et pignons"
      },
      {
        "driveId": "media/sujets/S-81/S81-08-pueblo-bonito-reconstitution-documentair.jpg",
        "r2Url": "media/sujets/S-81/S81-08-pueblo-bonito-reconstitution-documentair.jpg",
        "code": "08 · Reconstitution doc.",
        "fileName": "S81-08-pueblo-bonito-reconstitution-documentair.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Pueblo Bonito : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-81/S81-09-pueblo-bonito-vie-familiale-intergenerat.jpg",
        "r2Url": "media/sujets/S-81/S81-09-pueblo-bonito-vie-familiale-intergenerat.jpg",
        "code": "09 · Vie familiale inte.",
        "fileName": "S81-09-pueblo-bonito-vie-familiale-intergenerat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Pueblo Bonito : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-81/S81-10-pueblo-bonito-reconstitution-documentair.jpg",
        "r2Url": "media/sujets/S-81/S81-10-pueblo-bonito-reconstitution-documentair.jpg",
        "code": "10 · Reconstitution doc.",
        "fileName": "S81-10-pueblo-bonito-reconstitution-documentair.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Pueblo Bonito : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Pueblo Bonito : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "S-81",
    "title": "Pueblo Bonito",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les bâtisseurs de Chaco Canyon ont-ils élevé un complexe en pierre de six cent cinquante pièces et quatre étages en plein désert, avec deux cent mille poutres portées à dos d'homme ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Chaco Canyon, Nouveau-Mexique, env. 850–1250 pour le centre culturel",
    "approach": "Entre huit cent cinquante et onze cent cinquante, dans un canyon aride du Nouveau-Mexique, les Ancêtres des Pueblos construisent Pueblo Bonito en demi-cercle orienté avec précision sur la course du soleil.",
    "site": "Pueblo Bonito",
    "mapPlan": "Situer Chaco Canyon et les provenances documentées du bois.",
    "howTo": "Sans roue, sans métal ni bêtes de trait, des équipes acheminent à pied des troncs entiers de pin ponderosa depuis des montagnes situées à quatre-vingts kilomètres, posés sur des murs plaqués de fines tablettes de grès.",
    "lat": 36.06,
    "lon": -107.961,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "code": "01 · Armateur basque",
        "fileName": "PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Armateur basque et écrivain de bord comptant les barriques d'huile face aux charpentiers et dépeceurs",
        "labelEn": "Armateur basque et écrivain de bord comptant les barriques d'huile face aux charpentiers et dépeceurs"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "code": "02 · Maîtres tonneliers.",
        "fileName": "PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maîtres tonneliers basques et jeunes apprentis assemblant les barriques de chêne (barrikak) à Red Bay",
        "labelEn": "Maîtres tonneliers basques et jeunes apprentis assemblant les barriques de chêne (barrikak) à Red Bay"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "code": "03 · Acheminement des m.",
        "fileName": "PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Red Bay · La lumière en baril",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Red Bay · La lumière en baril"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "code": "04 · Artisans et bâtiss.",
        "fileName": "PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Red Bay · La lumière en baril selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Red Bay · La lumière en baril selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "code": "05 · Chauffe des chaudr.",
        "fileName": "PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fours de fonte basques sur Saddle Island : chauffe des chaudrons de cuivre sous abri de tuiles rouges (v. 1565)",
        "labelEn": "Fours de fonte basques sur Saddle Island : chauffe des chaudrons de cuivre sous abri de tuiles rouges (v. 1565)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "code": "06 · ★ Chaloupes balein.",
        "fileName": "PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chaloupes baleinières basques (txalupak) et roulage des barriques vers le galion dans la baie",
        "labelEn": "Chaloupes baleinières basques (txalupak) et roulage des barriques vers le galion dans la baie"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "code": "07 · Red Bay ·",
        "fileName": "PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Red Bay · La lumière en baril en pleine vie (Red Bay, Labrador, détroit de Belle-Isle, XVIe siècle)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Red Bay · La lumière en baril en pleine vie (Red Bay, Labrador, détroit de Belle-Isle, XVIe siècle)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "code": "08 · Aîné, mère enceint.",
        "fileName": "PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Red Bay · La lumière en baril : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Red Bay · La lumière en baril : aîné, mère enceinte, bébé emmailloté et enfants"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "code": "09 · PE-RB-001-Red-Bay.",
        "fileName": "PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "PE-RB-001-Red-Bay-Tonnellerie-XVIe",
        "labelEn": "PE-RB-001-Red-Bay-Tonnellerie-XVIe"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "code": "10 · Vieux calfat basque",
        "fileName": "PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transmission entre générations à Red Bay : vieux calfat basque formant les jeunes mousses (mutilak)",
        "labelEn": "Transmission entre générations à Red Bay : vieux calfat basque formant les jeunes mousses (mutilak)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "code": "11 · Reconstitution doc.",
        "fileName": "PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Red Bay · La lumière en baril : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Red Bay · La lumière en baril : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "code": "PE-RB-001",
    "title": "Red Bay · La lumière en baril",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment la graisse de baleine fondue sur un rivage glacé du Labrador au seizième siècle finissait-elle par éclairer les villes d'Europe ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Red Bay, Labrador, détroit de Belle-Isle, XVIe siècle",
    "approach": "Chaque été vers quinze cent soixante-cinq, des centaines de marins basques traversent l'Atlantique Nord sur leurs galions pour chasser la baleine boréale dans le détroit de Belle-Isle.",
    "site": "Red Bay et Saddle Island",
    "mapPlan": "Carte de la traversée, avec repères régionaux.",
    "howTo": "Sur l'île Saddle, sous des toits de tuiles rouges, ils font fondre le lard dans de grands chaudrons de cuivre sur des fours en pierre, puis écument l'huile purifiée dans des bacs d'eau froide.",
    "lat": 51.7319,
    "lon": -56.4256,
    "linkedPlaceId": "red-bay",
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-82/S82-01-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/S-82/S82-01-acheminement-materiaux-moyens-transport.jpg",
        "code": "01 · Acheminement des m.",
        "fileName": "S82-01-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Les aboiteaux acadiens de Grand-Pré",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Les aboiteaux acadiens de Grand-Pré"
      },
      {
        "driveId": "media/sujets/S-82/S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "r2Url": "media/sujets/S-82/S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "code": "02 · Artisans et bâtiss.",
        "fileName": "S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur les aboiteaux acadiens de Grand-Pré selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur les aboiteaux acadiens de Grand-Pré selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-82/S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "r2Url": "media/sujets/S-82/S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "code": "03 · Découpe des mottes",
        "fileName": "S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Découpe des mottes de spartine à la pelle ferrée d'aboiteau dans le marais de Grand-Pré (XVIIe s.)",
        "labelEn": "Découpe des mottes de spartine à la pelle ferrée d'aboiteau dans le marais de Grand-Pré (XVIIe s.)"
      },
      {
        "driveId": "media/sujets/S-82/S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "r2Url": "media/sujets/S-82/S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "code": "04 · ★ Aboiteaux acadie.",
        "fileName": "S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Les aboiteaux acadiens de Grand-Pré en pleine vie (Bassin des Mines, Acadie (Nouvelle-Écosse), XVIIe–XVIIIe siècles)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Les aboiteaux acadiens de Grand-Pré en pleine vie (Bassin des Mines, Acadie (Nouvelle-Écosse), XVIIe–XVIIIe siècles)"
      },
      {
        "driveId": "media/sujets/S-82/S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "r2Url": "media/sujets/S-82/S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "code": "05 · Reconstitution doc.",
        "fileName": "S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les aboiteaux acadiens de Grand-Pré : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les aboiteaux acadiens de Grand-Pré : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-82/S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "r2Url": "media/sujets/S-82/S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "code": "06 · Aîné, mère enceint.",
        "fileName": "S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Les aboiteaux acadiens de Grand-Pré : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Les aboiteaux acadiens de Grand-Pré : aîné, mère enceinte, bébé emmailloté et enfants"
      },
      {
        "driveId": "media/sujets/S-82/S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "r2Url": "media/sujets/S-82/S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "code": "07 · Édification",
        "fileName": "S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Édification de la levée en mottes de tourbe armées de branches d'épinette à Grand-Pré",
        "labelEn": "Édification de la levée en mottes de tourbe armées de branches d'épinette à Grand-Pré"
      },
      {
        "driveId": "media/sujets/S-82/S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "r2Url": "media/sujets/S-82/S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "code": "08 · Assemblage",
        "fileName": "S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblage de la dalle en bois équarri et de son clapet battant au fond de la tranchée",
        "labelEn": "Assemblage de la dalle en bois équarri et de son clapet battant au fond de la tranchée"
      },
      {
        "driveId": "media/sujets/S-82/S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "r2Url": "media/sujets/S-82/S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "code": "09 · Écoulement de l'eau",
        "fileName": "S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Écoulement de l'eau douce par le clapet d'aboiteau ouvert à marée basse dans le Bassin des Mines",
        "labelEn": "Écoulement de l'eau douce par le clapet d'aboiteau ouvert à marée basse dans le Bassin des Mines"
      },
      {
        "driveId": "media/sujets/S-82/S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "r2Url": "media/sujets/S-82/S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "code": "10 · Moisson du blé",
        "fileName": "S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moisson du blé sur les prés dessalés de Grand-Pré protégés par la digue d'aboiteau (XVIIIe s.)",
        "labelEn": "Moisson du blé sur les prés dessalés de Grand-Pré protégés par la digue d'aboiteau (XVIIIe s.)"
      }
    ],
    "code": "S-82",
    "title": "Les aboiteaux acadiens de Grand-Pré",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment un simple clapet de bois niché dans une digue a-t-il transformé les plus hautes marées du monde en terres fertiles, sans aucune pompe ?",
    "favoriteRank": "1",
    "addedToProd": false,
    "eraPlace": "Bassin des Mines, Acadie (Nouvelle-Écosse), XVIIe–XVIIIe siècles",
    "approach": "Dans la baie de Fundy, les marées montent de plus de douze mètres deux fois par jour. Pour gagner des terres fertiles sur l'océan, les Acadiens dressent des digues d'argile percées d'un conduit en bois : l'aboiteau.",
    "site": "Grand-Pré, bassin des Mines, Nouvelle-Écosse, Canada",
    "mapPlan": "Baie de Fundy → bassin des Mines → cap Blomidon et prés endigués de Grand-Pré.",
    "howTo": "Son secret tient dans un clapet battant en bois d'épinette. À marée haute, la pression de l'océan plaque la porte et bloque l'eau salée ; à marée basse, l'eau douce des terres pousse le clapet et s'écoule vers la mer.",
    "lat": 45.1094,
    "lon": -64.3103,
    "linkedPlaceId": "grand-pre",
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-83/S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "r2Url": "media/sujets/S-83/S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Grand Zimbabwe : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-83/S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "r2Url": "media/sujets/S-83/S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "code": "02 · Maitres macons Sho.",
        "fileName": "S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitres macons Shona elevant sans mortier la frise en chevrons de la Grande Enceinte de Grand Zimbabwe",
        "labelEn": "Maitres macons Shona elevant sans mortier la frise en chevrons de la Grande Enceinte de Grand Zimbabwe"
      },
      {
        "driveId": "media/sujets/S-83/S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "r2Url": "media/sujets/S-83/S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "code": "03 · Artisans et bâtiss.",
        "fileName": "S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Grand Zimbabwe : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-83/S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "r2Url": "media/sujets/S-83/S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "code": "04 · Maitres forgerons.",
        "fileName": "S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitres forgerons Shona actionnant les soufflets en peau de chevre pour forger houes de fer et parures",
        "labelEn": "Maitres forgerons Shona actionnant les soufflets en peau de chevre pour forger houes de fer et parures"
      },
      {
        "driveId": "media/sujets/S-83/S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "r2Url": "media/sujets/S-83/S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "code": "05 · ★ Dignitaires",
        "fileName": "S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dignitaires de la cour royale pres de la Tour Conique et porteurs de granit dans le couloir de pierre",
        "labelEn": "Dignitaires de la cour royale pres de la Tour Conique et porteurs de granit dans le couloir de pierre"
      },
      {
        "driveId": "media/sujets/S-83/S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "r2Url": "media/sujets/S-83/S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "code": "06 · Famille Shona deva.",
        "fileName": "S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille Shona devant les maisons circulaires en argile dhaka polie au coeur de Grand Zimbabwe (XIVe s.)",
        "labelEn": "Famille Shona devant les maisons circulaires en argile dhaka polie au coeur de Grand Zimbabwe (XIVe s.)"
      },
      {
        "driveId": "media/sujets/S-83/S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "r2Url": "media/sujets/S-83/S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Grand Zimbabwe : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-83/S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "r2Url": "media/sujets/S-83/S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "code": "08 · S83-Grand-Zimbabwe.",
        "fileName": "S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S83-Grand-Zimbabwe-Granit-XIVe",
        "labelEn": "S83-Grand-Zimbabwe-Granit-XIVe"
      },
      {
        "driveId": "media/sujets/S-83/S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "r2Url": "media/sujets/S-83/S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "code": "09 · Boeufs Sanga",
        "fileName": "S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boeufs Sanga et porteurs acheminant vivres et blocs de granit vers le complexe de la Colline",
        "labelEn": "Boeufs Sanga et porteurs acheminant vivres et blocs de granit vers le complexe de la Colline"
      },
      {
        "driveId": "media/sujets/S-83/S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "r2Url": "media/sujets/S-83/S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "code": "10 · Bouillie de mil",
        "fileName": "S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine quotidienne a Grand Zimbabwe (XIVe s.) : bouillie de mil et sorgho en poterie noire et lait caille",
        "labelEn": "Cuisine quotidienne a Grand Zimbabwe (XIVe s.) : bouillie de mil et sorgho en poterie noire et lait caille"
      }
    ],
    "code": "S-83",
    "title": "Grand Zimbabwe",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment les bâtisseurs d'Afrique australe ont-ils élevé des murailles courbes de granit de onze mètres de haut sans une seule goutte de mortier ?",
    "favoriteRank": "2",
    "addedToProd": false,
    "eraPlace": "Plateau du Zimbabwe, Afrique australe, XIe–XVe siècles",
    "approach": "Entre le onzième et le quinzième siècle, Grand Zimbabwe rayonne comme capitale royale et marchande des communautés Shona, reliée aux comptoirs de l'océan Indien.",
    "site": "Grand Zimbabwe, près de Masvingo, Zimbabwe",
    "mapPlan": "Afrique australe → plateau entre Zambèze et Limpopo → Grand Enclos et colline royale.",
    "howTo": "Les carriers chauffent les dômes naturels de granit au bois puis les refroidissent à l'eau pour détacher des plaques régulières, taillées aux percuteurs de dolérite et empilées par simple gravité.",
    "lat": -20.267,
    "lon": 30.933,
    "linkedPlaceId": "grand-zimbabwe",
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-84/S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "r2Url": "media/sujets/S-84/S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "code": "01 · Artisans du bambou",
        "fileName": "S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans du bambou de Zigong ligaturant et calfant un pipeline au mastic d'huile de tung et chaux",
        "labelEn": "Artisans du bambou de Zigong ligaturant et calfant un pipeline au mastic d'huile de tung et chaux"
      },
      {
        "driveId": "media/sujets/S-84/S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "r2Url": "media/sujets/S-84/S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "code": "02 · Grand tambour",
        "fileName": "S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand tambour de treuil tire par buffles d'eau et reseau de pipelines en bambou sur chevalets a Zigong",
        "labelEn": "Grand tambour de treuil tire par buffles d'eau et reseau de pipelines en bambou sur chevalets a Zigong"
      },
      {
        "driveId": "media/sujets/S-84/S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "r2Url": "media/sujets/S-84/S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "code": "03 · Bols de riz",
        "fileName": "S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas des foreurs et sauniers de Zigong (v. 1840) : bols de riz fumant, legumes saumures, tofu et the en bambou",
        "labelEn": "Repas des foreurs et sauniers de Zigong (v. 1840) : bols de riz fumant, legumes saumures, tofu et the en bambou"
      },
      {
        "driveId": "media/sujets/S-84/S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "r2Url": "media/sujets/S-84/S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "code": "04 · Forgerons de Zigong",
        "fileName": "S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgerons de Zigong martelant les longs trepans de forage en fer et griffes de repechage souterrain",
        "labelEn": "Forgerons de Zigong martelant les longs trepans de forage en fer et griffes de repechage souterrain"
      },
      {
        "driveId": "media/sujets/S-84/S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "r2Url": "media/sujets/S-84/S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "code": "05 · Tube de puisage",
        "fileName": "S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tube de puisage en bambou geant a clapet de cuir deversant la saumure profonde dans le canal de decantation",
        "labelEn": "Tube de puisage en bambou geant a clapet de cuir deversant la saumure profonde dans le canal de decantation"
      },
      {
        "driveId": "media/sujets/S-84/S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "r2Url": "media/sujets/S-84/S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "code": "06 · ★ Foreurs du Sichu.",
        "fileName": "S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foreurs du Sichuan actionnant au pied le balancier sous le derrick en sapin ligature de Zigong (1835)",
        "labelEn": "Foreurs du Sichuan actionnant au pied le balancier sous le derrick en sapin ligature de Zigong (1835)"
      },
      {
        "driveId": "media/sujets/S-84/S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "r2Url": "media/sujets/S-84/S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "code": "07 · S84-Zigong-Puits-B.",
        "fileName": "S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S84-Zigong-Puits-Bambou-XVIIIe",
        "labelEn": "S84-Zigong-Puits-Bambou-XVIIIe"
      },
      {
        "driveId": "media/sujets/S-84/S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "r2Url": "media/sujets/S-84/S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "code": "08 · Chargement des pan.",
        "fileName": "S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chargement des paniers de sel blanc sur les jonques en bois de la riviere Fuxi au pied des derricks de Zigong",
        "labelEn": "Chargement des paniers de sel blanc sur les jonques en bois de la riviere Fuxi au pied des derricks de Zigong"
      },
      {
        "driveId": "media/sujets/S-84/S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "r2Url": "media/sujets/S-84/S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "code": "09 · Aine, mere",
        "fileName": "S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille de sauniers de Zigong devant la halle d'evaporation chauffee au gaz de bambou : aine, mere et enfants",
        "labelEn": "Famille de sauniers de Zigong devant la halle d'evaporation chauffee au gaz de bambou : aine, mere et enfants"
      },
      {
        "driveId": "media/sujets/S-84/S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "r2Url": "media/sujets/S-84/S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "code": "10 · Marchand de sel",
        "fileName": "S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marchand de sel du Sichuan et commis au boulier inspectant les sauniers et porteurs de paniers a Zigong",
        "labelEn": "Marchand de sel du Sichuan et commis au boulier inspectant les sauniers et porteurs de paniers a Zigong"
      }
    ],
    "code": "S-84",
    "title": "Puits de sel et pipelines en bambou de Zigong",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment forer à mille mètres sous terre et canaliser du gaz naturel dans des tuyaux de bambou bien avant l'ère pétrolière moderne ?",
    "favoriteRank": "3",
    "addedToProd": false,
    "eraPlace": "Zigong, Sichuan, Chine, XIe–XIXe siècles (puits Shenhai 1835)",
    "approach": "En dix-huit cent trente-cinq, à Zigong dans le Sichuan, le puits Shenhai franchit pour la première fois au monde le cap des mille mètres de profondeur sous un derrick de sapin ligaturé.",
    "site": "Zigong, province du Sichuan, Chine",
    "mapPlan": "Chine → bassin du Sichuan → rivière Fuxi et champ de puits de Zigong.",
    "howTo": "En foulant en cadence un balancier de bois, les foreurs font rebondir un trépan de fer suspendu à un câble souple en lanières de bambou, puis remontent la saumure grâce à des treuils tirés par des buffles.",
    "lat": 29.3375,
    "lon": 104.7772,
    "linkedPlaceId": "zigong",
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-85/S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "r2Url": "media/sujets/S-85/S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "code": "01 · Al-Jazari tracant",
        "fileName": "S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Al-Jazari tracant au calame et aux pigments mineraux le plan de l'horloge a elephant dans son traite de 1206",
        "labelEn": "Al-Jazari tracant au calame et aux pigments mineraux le plan de l'horloge a elephant dans son traite de 1206"
      },
      {
        "driveId": "media/sujets/S-85/S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "r2Url": "media/sujets/S-85/S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "code": "02 · Al-Jazari et ses",
        "fileName": "S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Al-Jazari et ses apprentis calibrant le bol flotteur perce (tarjahar) dans le bassin de l'elephant a Amid (1206)",
        "labelEn": "Al-Jazari et ses apprentis calibrant le bol flotteur perce (tarjahar) dans le bassin de l'elephant a Amid (1206)"
      },
      {
        "driveId": "media/sujets/S-85/S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "r2Url": "media/sujets/S-85/S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "code": "03 · Serpents de laiton,",
        "fileName": "S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Etabli d'horloger hydraulique a Diyarbakir (1206) : serpents de laiton, billes de bronze, poulies et manuscrit",
        "labelEn": "Etabli d'horloger hydraulique a Diyarbakir (1206) : serpents de laiton, billes de bronze, poulies et manuscrit"
      },
      {
        "driveId": "media/sujets/S-85/S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "r2Url": "media/sujets/S-85/S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "code": "04 · Acheminement sur c.",
        "fileName": "S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement sur charrette a bras et mules du corps d'elephant en cuivre martele sous les portes d'Amid",
        "labelEn": "Acheminement sur charrette a bras et mules du corps d'elephant en cuivre martele sous les portes d'Amid"
      },
      {
        "driveId": "media/sujets/S-85/S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "r2Url": "media/sujets/S-85/S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "code": "05 · Reglage du sifflet",
        "fileName": "S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reglage du sifflet pneumatique hydraulique faisant chanter et pivoter le phenix au sommet de l'horloge",
        "labelEn": "Reglage du sifflet pneumatique hydraulique faisant chanter et pivoter le phenix au sommet de l'horloge"
      },
      {
        "driveId": "media/sujets/S-85/S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "r2Url": "media/sujets/S-85/S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "code": "06 · ★ Demonstration de.",
        "fileName": "S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Demonstration de l'horloge a elephant devant le souverain artuqide a Amid et les artisans chaudronniers (1206)",
        "labelEn": "Demonstration de l'horloge a elephant devant le souverain artuqide a Amid et les artisans chaudronniers (1206)"
      },
      {
        "driveId": "media/sujets/S-85/S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "r2Url": "media/sujets/S-85/S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "code": "07 · Remparts monumenta.",
        "fileName": "S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les remparts monumentaux en basalte noir d'Amid dominant la vallee du Tigre au debut du XIIIe siecle",
        "labelEn": "Les remparts monumentaux en basalte noir d'Amid dominant la vallee du Tigre au debut du XIIIe siecle"
      },
      {
        "driveId": "media/sujets/S-85/S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "r2Url": "media/sujets/S-85/S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "code": "08 · S85-Al-Jazari-Horl.",
        "fileName": "S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S85-Al-Jazari-Horloge-Elephant-1206",
        "labelEn": "S85-Al-Jazari-Horloge-Elephant-1206"
      },
      {
        "driveId": "media/sujets/S-85/S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "r2Url": "media/sujets/S-85/S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "code": "09 · Aine, mere enceinte",
        "fileName": "S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie quotidienne dans le quartier des dinandiers de basalte noir d'Amid (1206) : aine, mere enceinte et enfants",
        "labelEn": "Vie quotidienne dans le quartier des dinandiers de basalte noir d'Amid (1206) : aine, mere enceinte et enfants"
      },
      {
        "driveId": "media/sujets/S-85/S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "r2Url": "media/sujets/S-85/S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "code": "10 · Repas d'atelier",
        "fileName": "S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas d'atelier a Amid (1206) : pain plat au sesame, ragout de lentilles, grenades, pistaches et aiguiere de cuivre",
        "labelEn": "Repas d'atelier a Amid (1206) : pain plat au sesame, ragout de lentilles, grenades, pistaches et aiguiere de cuivre"
      }
    ],
    "code": "S-85",
    "title": "L’horloge à éléphant d’Al-Jazari",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment un simple bol de cuivre percé caché dans le ventre d'un éléphant faisait-il sonner les demi-heures avec une précision d'horloger en douze cent six ?",
    "favoriteRank": "4",
    "addedToProd": false,
    "eraPlace": "Diyarbakir (Amid), Haute-Mésopotamie / Anatolie, 1206",
    "approach": "À Amid, en Haute-Mésopotamie, l'ingénieur Badi al-Zaman al-Jazari conçoit pour la cour artuqide un automate monumental réunissant éléphant indien, dragons chinois et phénix.",
    "site": "Diyarbakir (ancienne Amid), Türkiye",
    "mapPlan": "Méditerranée orientale → Haute-Mésopotamie → Diyarbakir sur le Tigre.",
    "howTo": "Dans un réservoir dissimulé, un flotteur percé appelé tarjahar met exactement trente minutes à s'enfoncer : en coulant, il tire une cordelette qui libère une bille de bronze dans un serpent basculant.",
    "lat": 37.9109,
    "lon": 40.2273,
    "linkedPlaceId": "al-jazari",
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-86/S86-01-officier-compagnies-franches-commis-roi.jpg",
        "r2Url": "media/sujets/S-86/S86-01-officier-compagnies-franches-commis-roi.jpg",
        "code": "01 · Officier des Compa.",
        "fileName": "S86-01-officier-compagnies-franches-commis-roi.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Officier des Compagnies franches et commis du Roi face aux soldats et journaliers deblayant le quai gele",
        "labelEn": "Officier des Compagnies franches et commis du Roi face aux soldats et journaliers deblayant le quai gele"
      },
      {
        "driveId": "media/sujets/S-86/S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "r2Url": "media/sujets/S-86/S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "code": "02 · Charpentiers de ma.",
        "fileName": "S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charpentiers de marine reparant sous la neige les chaloupes morutieres tirees au sec pour l'hiver a Louisbourg",
        "labelEn": "Charpentiers de marine reparant sous la neige les chaloupes morutieres tirees au sec pour l'hiver a Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "r2Url": "media/sujets/S-86/S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "code": "03 · Traineau a boeufs",
        "fileName": "S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traineau a boeufs livrant les cordes de bois de chauffage dans les rues enneigees de Louisbourg (v. 1740)",
        "labelEn": "Traineau a boeufs livrant les cordes de bois de chauffage dans les rues enneigees de Louisbourg (v. 1740)"
      },
      {
        "driveId": "media/sujets/S-86/S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "r2Url": "media/sujets/S-86/S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "code": "04 · ★ Les remparts gla.",
        "fileName": "S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "A hauteur d'yeux d'une sentinelle sur les remparts glaces de Louisbourg coupee de l'Europe par la banquise",
        "labelEn": "A hauteur d'yeux d'une sentinelle sur les remparts glaces de Louisbourg coupee de l'Europe par la banquise"
      },
      {
        "driveId": "media/sujets/S-86/S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "r2Url": "media/sujets/S-86/S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "code": "05 · Chasseurs et femmes",
        "fileName": "S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chasseurs et femmes Mi'kmaq en raquettes apportant venaison et fourrures sur toboggan de bouleau a Louisbourg",
        "labelEn": "Chasseurs et femmes Mi'kmaq en raquettes apportant venaison et fourrures sur toboggan de bouleau a Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "r2Url": "media/sujets/S-86/S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "code": "06 · Table d'hiver",
        "fileName": "S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Table d'hiver a Louisbourg (1740) : soupe aux pois et lard sale, morue pochee, pain de munition et biere d'epinette",
        "labelEn": "Table d'hiver a Louisbourg (1740) : soupe aux pois et lard sale, morue pochee, pain de munition et biere d'epinette"
      },
      {
        "driveId": "media/sujets/S-86/S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "r2Url": "media/sujets/S-86/S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "code": "07 · Boulangers du Roi",
        "fileName": "S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulangers du Roi enfournant a la pelle de bois les miches de trois livres pour la garnison de Louisbourg",
        "labelEn": "Boulangers du Roi enfournant a la pelle de bois les miches de trois livres pour la garnison de Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "r2Url": "media/sujets/S-86/S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "code": "08 · Hiver 1740",
        "fileName": "S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hiver 1740 a Louisbourg : famille autour de l'atre de pierre, vieux pecheur, mere enceinte, bebe et morue salee",
        "labelEn": "Hiver 1740 a Louisbourg : famille autour de l'atre de pierre, vieux pecheur, mere enceinte, bebe et morue salee"
      },
      {
        "driveId": "media/sujets/S-86/S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "r2Url": "media/sujets/S-86/S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "code": "09 · S86-Louisbourg-Hiv.",
        "fileName": "S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S86-Louisbourg-Hiver-XVIIIe",
        "labelEn": "S86-Louisbourg-Hiver-XVIIIe"
      },
      {
        "driveId": "media/sujets/S-86/S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "r2Url": "media/sujets/S-86/S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "code": "10 · Barriques de farin.",
        "fileName": "S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reserves d'hivernage au Magasin du Roi de Louisbourg : barriques de farine, morue seche, raquettes et haches",
        "labelEn": "Reserves d'hivernage au Magasin du Roi de Louisbourg : barriques de farine, morue seche, raquettes et haches"
      }
    ],
    "code": "S-86",
    "title": "La forteresse de Louisbourg en hiver",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Comment nourrir et chauffer des milliers d'habitants enfermés tout l'hiver dans une forteresse coupée de l'Europe par les glaces de l'Atlantique ?",
    "favoriteRank": "5",
    "addedToProd": false,
    "eraPlace": "Île Royale (Cap-Breton), Nouvelle-France, vers 1740",
    "approach": "Vers dix-sept cent quarante, sur l'Île Royale au Cap-Breton, la banquise referme le port de Louisbourg pendant des mois, isolant pêcheurs, marchands et soldats des Compagnies franches.",
    "site": "Louisbourg, île du Cap-Breton, Nouvelle-Écosse, Canada",
    "mapPlan": "Atlantique Nord → golfe du Saint-Laurent → Île Royale → port et remparts de Louisbourg.",
    "howTo": "La survie repose sur une logistique minutieuse : les navires d'automne remplissent le Magasin du Roi de barriques de farine, de pois et de lard salé, complétées par des piles de morue séchée.",
    "lat": 45.8925,
    "lon": -59.985,
    "linkedPlaceId": "louisbourg",
    "baseHearts": 28
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-87/S87-01-aines-maitres-peche-mi-kmaq-observant.jpg",
        "r2Url": "media/sujets/S-87/S87-01-aines-maitres-peche-mi-kmaq-observant.jpg",
        "code": "01 · Aines et maitres",
        "fileName": "S87-01-aines-maitres-peche-mi-kmaq-observant.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aines et maitres de peche Mi'kmaq observant la maree et le courant de la Miramichi pour tracer le barrage a saumon",
        "labelEn": "Aines et maitres de peche Mi'kmaq observant la maree et le courant de la Miramichi pour tracer le barrage a saumon"
      },
      {
        "driveId": "media/sujets/S-87/S87-02-outillage-peche-mi-kmaq-foene-trois.jpg",
        "r2Url": "media/sujets/S-87/S87-02-outillage-peche-mi-kmaq-foene-trois.jpg",
        "code": "02 · Outillage de peche",
        "fileName": "S87-02-outillage-peche-mi-kmaq-foene-trois.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage de peche Mi'kmaq : foene a trois branches en bois dur et pointe d'os (leister), racines d'epinette et paniers",
        "labelEn": "Outillage de peche Mi'kmaq : foene a trois branches en bois dur et pointe d'os (leister), racines d'epinette et paniers"
      },
      {
        "driveId": "media/sujets/S-87/S87-03-chantier-riviere-miramichi-plantation-pi.jpg",
        "r2Url": "media/sujets/S-87/S87-03-chantier-riviere-miramichi-plantation-pi.jpg",
        "code": "03 · Plantation des pie.",
        "fileName": "S87-03-chantier-riviere-miramichi-plantation-pi.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier dans la riviere Miramichi : plantation des pieux en bois dur et tressage des claies de bouleau du barrage en V",
        "labelEn": "Chantier dans la riviere Miramichi : plantation des pieux en bois dur et tressage des claies de bouleau du barrage en V"
      },
      {
        "driveId": "media/sujets/S-87/S87-04-vue-ensemble-vivante-metepenagiag-grand.jpg",
        "r2Url": "media/sujets/S-87/S87-04-vue-ensemble-vivante-metepenagiag-grand.jpg",
        "code": "04 · ★ Grand barrage",
        "fileName": "S87-04-vue-ensemble-vivante-metepenagiag-grand.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble vivante de Metepenagiag : grand barrage a saumon en V sur la Miramichi et village de wigwams en ecorce de bouleau",
        "labelEn": "Vue d'ensemble vivante de Metepenagiag : grand barrage a saumon en V sur la Miramichi et village de wigwams en ecorce de bouleau"
      },
      {
        "driveId": "media/sujets/S-87/S87-05-recolte-abondante-saumon-atlantique-nass.jpg",
        "r2Url": "media/sujets/S-87/S87-05-recolte-abondante-saumon-atlantique-nass.jpg",
        "code": "05 · Recolte abondante",
        "fileName": "S87-05-recolte-abondante-saumon-atlantique-nass.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Recolte abondante du saumon atlantique dans la nasse centrale du barrage de Metepenagiag depuis un canot d'ecorce",
        "labelEn": "Recolte abondante du saumon atlantique dans la nasse centrale du barrage de Metepenagiag depuis un canot d'ecorce"
      },
      {
        "driveId": "media/sujets/S-87/S87-06-vie-familiale-wigwam-ecorce-bouleau-mete.jpg",
        "r2Url": "media/sujets/S-87/S87-06-vie-familiale-wigwam-ecorce-bouleau-mete.jpg",
        "code": "06 · Aine, mere, bebe",
        "fileName": "S87-06-vie-familiale-wigwam-ecorce-bouleau-mete.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie familiale sous le wigwam d'ecorce de bouleau a Metepenagiag : aine, mere, bebe en porte-bebe de bois sculpte et enfants",
        "labelEn": "Vie familiale sous le wigwam d'ecorce de bouleau a Metepenagiag : aine, mere, bebe en porte-bebe de bois sculpte et enfants"
      },
      {
        "driveId": "media/sujets/S-87/S87-07-carrefour-fluvial-mi-kma-ki-canots.jpg",
        "r2Url": "media/sujets/S-87/S87-07-carrefour-fluvial-mi-kma-ki-canots.jpg",
        "code": "07 · Canots d'ecorce ac.",
        "fileName": "S87-07-carrefour-fluvial-mi-kma-ki-canots.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Carrefour fluvial de Mi'kma'ki : canots d'ecorce accostant a Metepenagiag pour les grands rassemblements d'ete et d'automne",
        "labelEn": "Carrefour fluvial de Mi'kma'ki : canots d'ecorce accostant a Metepenagiag pour les grands rassemblements d'ete et d'automne"
      },
      {
        "driveId": "media/sujets/S-87/S87-08-site-naturel-metepenagiag-confluent-deux.jpg",
        "r2Url": "media/sujets/S-87/S87-08-site-naturel-metepenagiag-confluent-deux.jpg",
        "code": "08 · Site naturel",
        "fileName": "S87-08-site-naturel-metepenagiag-confluent-deux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site naturel de Metepenagiag au confluent des deux branches de la Miramichi avant la montee du saumon (v. 500 av. n. e.)",
        "labelEn": "Site naturel de Metepenagiag au confluent des deux branches de la Miramichi avant la montee du saumon (v. 500 av. n. e.)"
      },
      {
        "driveId": "media/sujets/S-87/S87-09-conservation-hiver-metepenagiag-filets-s.jpg",
        "r2Url": "media/sujets/S-87/S87-09-conservation-hiver-metepenagiag-filets-s.jpg",
        "code": "09 · Filets de saumon",
        "fileName": "S87-09-conservation-hiver-metepenagiag-filets-s.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Conservation pour l'hiver a Metepenagiag : filets de saumon et d'esturgeon fumes doucement sur claies de bois au-dessus de braises d'aulne",
        "labelEn": "Conservation pour l'hiver a Metepenagiag : filets de saumon et d'esturgeon fumes doucement sur claies de bois au-dessus de braises d'aulne"
      },
      {
        "driveId": "media/sujets/S-87/S87-10-trois-mille-ans-presence-continue-haute.jpg",
        "r2Url": "media/sujets/S-87/S87-10-trois-mille-ans-presence-continue-haute.jpg",
        "code": "10 · La haute terrasse",
        "fileName": "S87-10-trois-mille-ans-presence-continue-haute.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Trois mille ans de presence continue : la haute terrasse boisee de Metepenagiag veillant sur le confluent paisible de la Miramichi",
        "labelEn": "Trois mille ans de presence continue : la haute terrasse boisee de Metepenagiag veillant sur le confluent paisible de la Miramichi"
      }
    ],
    "code": "S-87",
    "title": "Metepenagiag et les barrages à saumon mi'kmaq",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Comment une clôture de bois tressée dans le courant nourrissait-elle tout un village saison après saison pendant trois mille ans ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Vallée de la Miramichi (Mi'kma'ki), Nouveau-Brunswick, v. 500 av. n. è.–XVIe siècle",
    "approach": "Ouvrir au ras de l'eau à la jonction des deux bras de la Miramichi, suivre l'entonnoir du barrage en pieux jusqu'aux claies de fumage et à l'intérieur du wigwam d'écorce.",
    "site": "Metepenagiag (Red Bank), rivière Miramichi, Nouveau-Brunswick, Canada",
    "mapPlan": "Golfe du Saint-Laurent → baie de Miramichi → confluence des rivières Petite Miramichi du Sud-Ouest et du Nord-Ouest (46.9422, -65.8086).",
    "howTo": "Coupe hydraulique d'un barrage de pêche (fish weir) en V guidant la montaison du saumon vers la chambre de capture à marée descendante.",
    "lat": 46.9422,
    "lon": -65.8086,
    "linkedPlaceId": null,
    "baseHearts": 29
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-88/S88-01-maitre-facteur-canot-wolastoqiyik-choisi.jpg",
        "r2Url": "media/sujets/S-88/S88-01-maitre-facteur-canot-wolastoqiyik-choisi.jpg",
        "code": "01 · Maitre facteur",
        "fileName": "S88-01-maitre-facteur-canot-wolastoqiyik-choisi.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre facteur de canot Wolastoqiyik choisissant en foret un grand bouleau blanc sans noeud pour lever une seule feuille d'ecorce",
        "labelEn": "Maitre facteur de canot Wolastoqiyik choisissant en foret un grand bouleau blanc sans noeud pour lever une seule feuille d'ecorce"
      },
      {
        "driveId": "media/sujets/S-88/S88-02-chantier-canot-wolastoq-mise-forme-ecorc.jpg",
        "r2Url": "media/sujets/S-88/S88-02-chantier-canot-wolastoq-mise-forme-ecorc.jpg",
        "code": "02 · Mise en forme",
        "fileName": "S88-02-chantier-canot-wolastoq-mise-forme-ecorc.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'un canot du Wolastoq : mise en forme de l'ecorce dans le lit de pieux, membrures de cedre cintrées a l'eau chaude et gomme d'epinette",
        "labelEn": "Chantier d'un canot du Wolastoq : mise en forme de l'ecorce dans le lit de pieux, membrures de cedre cintrées a l'eau chaude et gomme d'epinette"
      },
      {
        "driveId": "media/sujets/S-88/S88-03-transmission-village-ete-meductic-grand.jpg",
        "r2Url": "media/sujets/S-88/S88-03-transmission-village-ete-meductic-grand.jpg",
        "code": "03 · ★ Grand-mere tress.",
        "fileName": "S88-03-transmission-village-ete-meductic-grand.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transmission au village d'ete de Meductic : grand-mere tressant les éclisses de frene noir, mere, bebe et enfants gravant l'ecorce",
        "labelEn": "Transmission au village d'ete de Meductic : grand-mere tressant les éclisses de frene noir, mere, bebe et enfants gravant l'ecorce"
      },
      {
        "driveId": "media/sujets/S-88/S88-04-fleuve-lumineux-wolastoq-canots-ecorce-w.jpg",
        "r2Url": "media/sujets/S-88/S88-04-fleuve-lumineux-wolastoq-canots-ecorce-w.jpg",
        "code": "04 · Canots d'ecorce Wo.",
        "fileName": "S88-04-fleuve-lumineux-wolastoq-canots-ecorce-w.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur le fleuve lumineux Wolastoq : canots d'ecorce Wolastoqiyik aux proues relevees glissant entre les iles fertiles (v. 1580)",
        "labelEn": "Sur le fleuve lumineux Wolastoq : canots d'ecorce Wolastoqiyik aux proues relevees glissant entre les iles fertiles (v. 1580)"
      },
      {
        "driveId": "media/sujets/S-88/S88-05-grande-autoroute-fluviale-wolastoq-fleuv.jpg",
        "r2Url": "media/sujets/S-88/S88-05-grande-autoroute-fluviale-wolastoq-fleuv.jpg",
        "code": "05 · Grande autoroute f.",
        "fileName": "S88-05-grande-autoroute-fluviale-wolastoq-fleuv.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande autoroute fluviale du Wolastoq (fleuve Saint-Jean) et ses rapides rocheux imposant l'art du portage (v. 1550)",
        "labelEn": "La grande autoroute fluviale du Wolastoq (fleuve Saint-Jean) et ses rapides rocheux imposant l'art du portage (v. 1550)"
      },
      {
        "driveId": "media/sujets/S-88/S88-06-genie-legerete-sentier-portage-seul-homm.jpg",
        "r2Url": "media/sujets/S-88/S88-06-genie-legerete-sentier-portage-seul-homm.jpg",
        "code": "06 · Un seul homme",
        "fileName": "S88-06-genie-legerete-sentier-portage-seul-homm.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le genie de la legerete sur le sentier de portage : un seul homme portant sur ses epaules le canot d'ecorce retourne a travers la foret",
        "labelEn": "Le genie de la legerete sur le sentier de portage : un seul homme portant sur ses epaules le canot d'ecorce retourne a travers la foret"
      },
      {
        "driveId": "media/sujets/S-88/S88-07-trousse-reparation-portage-wolastoqiyik.jpg",
        "r2Url": "media/sujets/S-88/S88-07-trousse-reparation-portage-wolastoqiyik.jpg",
        "code": "07 · Rouleau d'ecorce.",
        "fileName": "S88-07-trousse-reparation-portage-wolastoqiyik.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Trousse de reparation de portage Wolastoqiyik : rouleau d'ecorce, racines d'epinette fendues, poix de resine noire et alene en os",
        "labelEn": "Trousse de reparation de portage Wolastoqiyik : rouleau d'ecorce, racines d'epinette fendues, poix de resine noire et alene en os"
      },
      {
        "driveId": "media/sujets/S-88/S88-08-croisee-bassins-versants-rencontre-diplo.jpg",
        "r2Url": "media/sujets/S-88/S88-08-croisee-bassins-versants-rencontre-diplo.jpg",
        "code": "08 · Rencontre diplomat.",
        "fileName": "S88-08-croisee-bassins-versants-rencontre-diplo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "A la croisee des bassins versants : rencontre diplomatique et echanges de fourrures, wampum et silex entre nations alliees Wabanaki",
        "labelEn": "A la croisee des bassins versants : rencontre diplomatique et echanges de fourrures, wampum et silex entre nations alliees Wabanaki"
      },
      {
        "driveId": "media/sujets/S-88/S88-09-halte-nourriciere-bord-wolastoq-crosses.jpg",
        "r2Url": "media/sujets/S-88/S88-09-halte-nourriciere-bord-wolastoq-crosses.jpg",
        "code": "09 · Crosses de fougere",
        "fileName": "S88-09-halte-nourriciere-bord-wolastoq-crosses.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Halte nourriciere au bord du Wolastoq : crosses de fougere a l'autruche (fiddleheads), omble grille, mais et gateau de sucre d'erable",
        "labelEn": "Halte nourriciere au bord du Wolastoq : crosses de fougere a l'autruche (fiddleheads), omble grille, mais et gateau de sucre d'erable"
      },
      {
        "driveId": "media/sujets/S-88/S88-10-memoire-vivante-wolastokuk-sillon-millen.jpg",
        "r2Url": "media/sujets/S-88/S88-10-memoire-vivante-wolastokuk-sillon-millen.jpg",
        "code": "10 · Le sillon millenai.",
        "fileName": "S88-10-memoire-vivante-wolastokuk-sillon-millen.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire vivante du Wolastokuk : le sillon millenaire d'un sentier de portage bordé de grands bouleaux blancs dominant le fleuve",
        "labelEn": "Memoire vivante du Wolastokuk : le sillon millenaire d'un sentier de portage bordé de grands bouleaux blancs dominant le fleuve"
      }
    ],
    "code": "S-88",
    "title": "Les portages d'écorce du Wolastoq",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment un réseau de rivières et de sentiers forestiers reliait-il la baie de Fundy au Saint-Laurent grâce à une embarcation qu'un seul porteur pouvait hisser sur ses épaules ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Bassin du fleuve Wolastoq (Saint-Jean), Nouveau-Brunswick, v. 1500–1650",
    "approach": "Partir de la récolte printanière de l'écorce de bouleau blanc, suivre la couture aux racines d'épinette, puis accompagner une famille franchissant le grand portage de Grand-Sault.",
    "site": "Grand-Sault (Malabeam) et vallée du Wolastoq, Nouveau-Brunswick, Canada",
    "mapPlan": "Baie de Fundy → fleuve Wolastoq → portage de Grand-Sault → rivière Madawaska et lac Témiscouata vers le Saint-Laurent (47.0508, -67.7419).",
    "howTo": "Anatomie éclatée d'un canot d'écorce de bouleau : feuille unique d'écorce, varangues de cèdre blanc cintrées à l'eau chaude, couture watap et scellement à la résine.",
    "lat": 47.0508,
    "lon": -67.7419,
    "linkedPlaceId": null,
    "baseHearts": 30
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-89/S89-01-explorateurs-scandinaves-charpentier-nor.jpg",
        "r2Url": "media/sujets/S-89/S89-01-explorateurs-scandinaves-charpentier-nor.jpg",
        "code": "01 · Explorateurs scand.",
        "fileName": "S89-01-explorateurs-scandinaves-charpentier-nor.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Explorateurs scandinaves et charpentier nordique inspectant le bois flotte a L'Anse aux Meadows",
        "labelEn": "Explorateurs scandinaves et charpentier nordique inspectant le bois flotte a L'Anse aux Meadows"
      },
      {
        "driveId": "media/sujets/S-89/S89-02-chantier-halle-nordique-terre-neuve-murs.jpg",
        "r2Url": "media/sujets/S-89/S89-02-chantier-halle-nordique-terre-neuve-murs.jpg",
        "code": "02 · Murs epais",
        "fileName": "S89-02-chantier-halle-nordique-terre-neuve-murs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'une halle nordique a Terre-Neuve : murs epais en mottes de tourbe sur charpente",
        "labelEn": "Chantier d'une halle nordique a Terre-Neuve : murs epais en mottes de tourbe sur charpente"
      },
      {
        "driveId": "media/sujets/S-89/S89-03-forgerons-nordiques-1021-premiere-forge.jpg",
        "r2Url": "media/sujets/S-89/S89-03-forgerons-nordiques-1021-premiere-forge.jpg",
        "code": "03 · Forgerons nordiques",
        "fileName": "S89-03-forgerons-nordiques-1021-premiere-forge.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgerons nordiques (1021) : premiere forge de fer des marais au bas-fourneau d'argile",
        "labelEn": "Forgerons nordiques (1021) : premiere forge de fer des marais au bas-fourneau d'argile"
      },
      {
        "driveId": "media/sujets/S-89/S89-04-outillage-atteste-anse-meadows-rivets-fe.jpg",
        "r2Url": "media/sujets/S-89/S89-04-outillage-atteste-anse-meadows-rivets-fe.jpg",
        "code": "04 · Rivets de fer",
        "fileName": "S89-04-outillage-atteste-anse-meadows-rivets-fe.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage atteste a L'Anse aux Meadows : rivets de fer forge, fusaiole en steatite et os",
        "labelEn": "Outillage atteste a L'Anse aux Meadows : rivets de fer forge, fusaiole en steatite et os"
      },
      {
        "driveId": "media/sujets/S-89/S89-05-charpentiers-marine-nordiques-reparant-b.jpg",
        "r2Url": "media/sujets/S-89/S89-05-charpentiers-marine-nordiques-reparant-b.jpg",
        "code": "05 · Charpentiers de ma.",
        "fileName": "S89-05-charpentiers-marine-nordiques-reparant-b.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charpentiers de marine nordiques reparant les bordages a clins d'un knarr sur la greve",
        "labelEn": "Charpentiers de marine nordiques reparant les bordages a clins d'un knarr sur la greve"
      },
      {
        "driveId": "media/sujets/S-89/S89-06-transport-maritime-nordique-chargement-k.jpg",
        "r2Url": "media/sujets/S-89/S89-06-transport-maritime-nordique-chargement-k.jpg",
        "code": "06 · Chargement du knarr",
        "fileName": "S89-06-transport-maritime-nordique-chargement-k.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport maritime nordique : chargement du knarr a Epaves Bay dans la brume subarctique",
        "labelEn": "Transport maritime nordique : chargement du knarr a Epaves Bay dans la brume subarctique"
      },
      {
        "driveId": "media/sujets/S-89/S89-07-vue-large-campement-nordique-anse-meadow.jpg",
        "r2Url": "media/sujets/S-89/S89-07-vue-large-campement-nordique-anse-meadow.jpg",
        "code": "07 · ★ Vue large",
        "fileName": "S89-07-vue-large-campement-nordique-anse-meadow.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue large du campement nordique de L'Anse aux Meadows en pleine vie (1021) et navire knarr",
        "labelEn": "Vue large du campement nordique de L'Anse aux Meadows en pleine vie (1021) et navire knarr"
      },
      {
        "driveId": "media/sujets/S-89/S89-08-site-naturel-epaves-bay-terre-neuve.jpg",
        "r2Url": "media/sujets/S-89/S89-08-site-naturel-epaves-bay-terre-neuve.jpg",
        "code": "08 · Terrasse herbeuse.",
        "fileName": "S89-08-site-naturel-epaves-bay-terre-neuve.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site naturel d'Epaves Bay a Terre-Neuve vers 1021 : terrasse herbeuse subarctique et detroit",
        "labelEn": "Site naturel d'Epaves Bay a Terre-Neuve vers 1021 : terrasse herbeuse subarctique et detroit"
      },
      {
        "driveId": "media/sujets/S-89/S89-09-interieur-habite-halle-tourbe-1021-foyer.jpg",
        "r2Url": "media/sujets/S-89/S89-09-interieur-habite-halle-tourbe-1021-foyer.jpg",
        "code": "09 · Foyer central, met.",
        "fileName": "S89-09-interieur-habite-halle-tourbe-1021-foyer.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Interieur habite d'une halle de tourbe (1021) : foyer central, metier a tisser et noix",
        "labelEn": "Interieur habite d'une halle de tourbe (1021) : foyer central, metier a tisser et noix"
      },
      {
        "driveId": "media/sujets/S-89/S89-10-memoire-vivante-anse-meadows-bourrelets.jpg",
        "r2Url": "media/sujets/S-89/S89-10-memoire-vivante-anse-meadows-bourrelets.jpg",
        "code": "10 · Bourrelets herbeux",
        "fileName": "S89-10-memoire-vivante-anse-meadows-bourrelets.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire vivante de L'Anse aux Meadows : bourrelets herbeux des halles de 1021 face a la mer",
        "labelEn": "Memoire vivante de L'Anse aux Meadows : bourrelets herbeux des halles de 1021 face a la mer"
      }
    ],
    "code": "S-89",
    "title": "L'Anse aux Meadows · La forge de tourbe",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment une expédition venue du Groenland a-t-elle fondu le premier fer d'Amérique dans un four d'argile en l'an 1021 à la pointe de Terre-Neuve ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Pointe nord de Terre-Neuve, détroit de Belle-Isle, vers 1021",
    "approach": "Partir d'un rivet de fer rouillé et d'une noix de caryer retrouvés dans la tourbe, reconstruire les maisons de mottes herbeuses, puis montrer la coulée du fer des marais.",
    "site": "L'Anse aux Meadows, péninsule Great Northern, Terre-Neuve-et-Labrador, Canada",
    "mapPlan": "Atlantique Nord → Groenland → détroit de Belle-Isle → baie d'Épaves et terrasses de L'Anse aux Meadows (51.5956, -55.5333).",
    "howTo": "Chaîne pyrotechnologique du fer des marais (bog iron) : récolte du minerai dans la tourbière, bas fourneau d'argile au charbon de bois et martelage des rivets navals.",
    "lat": 51.5956,
    "lon": -55.5333,
    "linkedPlaceId": null,
    "baseHearts": 16
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-90/S90-01-mere-clan-wendat-aines-choisissant-semen.jpg",
        "r2Url": "media/sujets/S-90/S90-01-mere-clan-wendat-aines-choisissant-semen.jpg",
        "code": "01 · Mere de clan",
        "fileName": "S90-01-mere-clan-wendat-aines-choisissant-semen.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mere de clan Wendat et aines choisissant les semences de mais, haricots et courges",
        "labelEn": "Mere de clan Wendat et aines choisissant les semences de mais, haricots et courges"
      },
      {
        "driveId": "media/sujets/S-90/S90-02-chantier-maison-longue-wendat-perches-ce.jpg",
        "r2Url": "media/sujets/S-90/S90-02-chantier-maison-longue-wendat-perches-ce.jpg",
        "code": "02 · Perches de cedre",
        "fileName": "S90-02-chantier-maison-longue-wendat-perches-ce.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'une maison-longue wendat : perches de cedre en berceau et ecorces d'orme",
        "labelEn": "Chantier d'une maison-longue wendat : perches de cedre en berceau et ecorces d'orme"
      },
      {
        "driveId": "media/sujets/S-90/S90-03-outillage-agricole-pre-contact-houes-omo.jpg",
        "r2Url": "media/sujets/S-90/S90-03-outillage-agricole-pre-contact-houes-omo.jpg",
        "code": "03 · Houes en omoplate",
        "fileName": "S90-03-outillage-agricole-pre-contact-houes-omo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage agricole pre-contact : houes en omoplate de cerf, batons fouisseurs et poterie",
        "labelEn": "Outillage agricole pre-contact : houes en omoplate de cerf, batons fouisseurs et poterie"
      },
      {
        "driveId": "media/sujets/S-90/S90-04-transport-echanges-wendat-paniers-mais-s.jpg",
        "r2Url": "media/sujets/S-90/S90-04-transport-echanges-wendat-paniers-mais-s.jpg",
        "code": "04 · Paniers de mais",
        "fileName": "S90-04-transport-echanges-wendat-paniers-mais-s.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport et echanges wendat : paniers de mais sec, chanvre et canots d'ecorce",
        "labelEn": "Transport et echanges wendat : paniers de mais sec, chanvre et canots d'ecorce"
      },
      {
        "driveId": "media/sujets/S-90/S90-05-vue-large-village-wendat-pleine-vie.jpg",
        "r2Url": "media/sujets/S-90/S90-05-vue-large-village-wendat-pleine-vie.jpg",
        "code": "05 · ★ Maisons-longues.",
        "fileName": "S90-05-vue-large-village-wendat-pleine-vie.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue large d'un village wendat en pleine vie : maisons-longues, triple palissade et champs",
        "labelEn": "Vue large d'un village wendat en pleine vie : maisons-longues, triple palissade et champs"
      },
      {
        "driveId": "media/sujets/S-90/S90-06-site-naturel-wendake-plateau-boise-erabl.jpg",
        "r2Url": "media/sujets/S-90/S90-06-site-naturel-wendake-plateau-boise-erabl.jpg",
        "code": "06 · Site naturel",
        "fileName": "S90-06-site-naturel-wendake-plateau-boise-erabl.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site naturel de Wendake sur un plateau boise d'erables et de pins blancs (v. 1480)",
        "labelEn": "Site naturel de Wendake sur un plateau boise d'erables et de pins blancs (v. 1480)"
      },
      {
        "driveId": "media/sujets/S-90/S90-07-agronomie-trois-soeurs-haricots-grimpant.jpg",
        "r2Url": "media/sujets/S-90/S90-07-agronomie-trois-soeurs-haricots-grimpant.jpg",
        "code": "07 · Agronomie des Trois",
        "fileName": "S90-07-agronomie-trois-soeurs-haricots-grimpant.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Agronomie des Trois Soeurs : haricots grimpant sur le mais au-dessus des courges",
        "labelEn": "Agronomie des Trois Soeurs : haricots grimpant sur le mais au-dessus des courges"
      },
      {
        "driveId": "media/sujets/S-90/S90-08-interieur-maison-longue-wendat-foyers-ce.jpg",
        "r2Url": "media/sujets/S-90/S90-08-interieur-maison-longue-wendat-foyers-ce.jpg",
        "code": "08 · Foyers centraux",
        "fileName": "S90-08-interieur-maison-longue-wendat-foyers-ce.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Interieur d'une maison-longue wendat : foyers centraux et mais sechant sous la voute",
        "labelEn": "Interieur d'une maison-longue wendat : foyers centraux et mais sechant sous la voute"
      },
      {
        "driveId": "media/sujets/S-90/S90-09-cuisine-wendat-mouture-mais-pilon-bois.jpg",
        "r2Url": "media/sujets/S-90/S90-09-cuisine-wendat-mouture-mais-pilon-bois.jpg",
        "code": "09 · Cuisine wendat",
        "fileName": "S90-09-cuisine-wendat-mouture-mais-pilon-bois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine wendat : mouture du mais au pilon de bois et cuisson de la sagamite",
        "labelEn": "Cuisine wendat : mouture du mais au pilon de bois et cuisson de la sagamite"
      },
      {
        "driveId": "media/sujets/S-90/S90-10-memoire-vivante-wendake-crepuscule-brume.jpg",
        "r2Url": "media/sujets/S-90/S90-10-memoire-vivante-wendake-crepuscule-brume.jpg",
        "code": "10 · Brume d'automne",
        "fileName": "S90-10-memoire-vivante-wendake-crepuscule-brume.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire vivante de Wendake au crepuscule : brume d'automne sur les collines ancestrales",
        "labelEn": "Memoire vivante de Wendake au crepuscule : brume d'automne sur les collines ancestrales"
      }
    ],
    "code": "S-90",
    "title": "Maisons-longues wendat et agronomie des Trois Sœurs",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment nourrir et loger mille cinq cents habitants dans un bourg palissadé sans charrue, sans bétail ni engrais animal ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Wendake (Huronie) et vallée laurentienne, Ontario / Québec, v. 1450–1600",
    "approach": "Franchir la triple palissade de pieux, traverser l'allée centrale enfumée d'une maison-longue de trente-cinq mètres, puis sortir dans les champs de buttes des Trois Sœurs.",
    "site": "Wendake (entre le lac Simcoe et la baie Georgienne), Ontario, Canada",
    "mapPlan": "Grands Lacs → baie Georgienne → plateau agricole de Wendake et réseau de sentiers inter-villages (44.7336, -79.8453).",
    "howTo": "Coupe symbiotique d'une butte agricole des Trois Sœurs (tuteur de maïs, fixation d'azote par le haricot, paillis vivant de courge) couplée à la coupe thermique d'une maison-longue.",
    "lat": 44.7336,
    "lon": -79.8453,
    "linkedPlaceId": null,
    "baseHearts": 17
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-91/S91-01-samuel-champlain-ses-charpentiers-tracan.jpg",
        "r2Url": "media/sujets/S-91/S91-01-samuel-champlain-ses-charpentiers-tracan.jpg",
        "code": "01 · Samuel de Champlain",
        "fileName": "S91-01-samuel-champlain-ses-charpentiers-tracan.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Samuel de Champlain et ses charpentiers tracant le plan de l'Habitation de Quebec (juillet 1608)",
        "labelEn": "Samuel de Champlain et ses charpentiers tracant le plan de l'Habitation de Quebec (juillet 1608)"
      },
      {
        "driveId": "media/sujets/S-91/S91-02-chantier-habitation-quebec-ete-1608-scia.jpg",
        "r2Url": "media/sujets/S-91/S91-02-chantier-habitation-quebec-ete-1608-scia.jpg",
        "code": "02 · Sciage de long,",
        "fileName": "S91-02-chantier-habitation-quebec-ete-1608-scia.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier de l'Habitation de Quebec (ete 1608) : sciage de long, fosses et magasin en bois",
        "labelEn": "Chantier de l'Habitation de Quebec (ete 1608) : sciage de long, fosses et magasin en bois"
      },
      {
        "driveId": "media/sujets/S-91/S91-03-outillage-batisseurs-1608-doloire-scie-l.jpg",
        "r2Url": "media/sujets/S-91/S91-03-outillage-batisseurs-1608-doloire-scie-l.jpg",
        "code": "03 · Doloire, scie",
        "fileName": "S91-03-outillage-batisseurs-1608-doloire-scie-l.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage des batisseurs de 1608 : doloire, scie de long, boussole marine et herbes d'annedda",
        "labelEn": "Outillage des batisseurs de 1608 : doloire, scie de long, boussole marine et herbes d'annedda"
      },
      {
        "driveId": "media/sujets/S-91/S91-04-transport-fluvial-nouvelle-france-barque.jpg",
        "r2Url": "media/sujets/S-91/S91-04-transport-fluvial-nouvelle-france-barque.jpg",
        "code": "04 · Barque a voiles",
        "fileName": "S91-04-transport-fluvial-nouvelle-france-barque.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport fluvial en Nouvelle-France : barque a voiles déchargeant barriques au quai de Quebec",
        "labelEn": "Transport fluvial en Nouvelle-France : barque a voiles déchargeant barriques au quai de Quebec"
      },
      {
        "driveId": "media/sujets/S-91/S91-05-vue-ensemble-habitation-quebec-achevee-n.jpg",
        "r2Url": "media/sujets/S-91/S91-05-vue-ensemble-habitation-quebec-achevee-n.jpg",
        "code": "05 · ★ Vue d'ensemble",
        "fileName": "S91-05-vue-ensemble-habitation-quebec-achevee-n.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble de l'Habitation de Quebec achevee sous la neige du premier hiver (1608-1609)",
        "labelEn": "Vue d'ensemble de l'Habitation de Quebec achevee sous la neige du premier hiver (1608-1609)"
      },
      {
        "driveId": "media/sujets/S-91/S91-06-site-naturel-kebec-juillet-1608-retrecis.jpg",
        "r2Url": "media/sujets/S-91/S91-06-site-naturel-kebec-juillet-1608-retrecis.jpg",
        "code": "06 · Retrecissement du.",
        "fileName": "S91-06-site-naturel-kebec-juillet-1608-retrecis.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site naturel de Kebec en juillet 1608 : retrecissement du Saint-Laurent au pied du Cap Diamant",
        "labelEn": "Site naturel de Kebec en juillet 1608 : retrecissement du Saint-Laurent au pied du Cap Diamant"
      },
      {
        "driveId": "media/sujets/S-91/S91-07-hiver-glacial-quebec-1609-tisane-epinett.jpg",
        "r2Url": "media/sujets/S-91/S91-07-hiver-glacial-quebec-1609-tisane-epinett.jpg",
        "code": "07 · Hiver glacial",
        "fileName": "S91-07-hiver-glacial-quebec-1609-tisane-epinett.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hiver glacial a Quebec (1609) : tisane d'epinette et de cedre blanc (annedda) contre le scorbut",
        "labelEn": "Hiver glacial a Quebec (1609) : tisane d'epinette et de cedre blanc (annedda) contre le scorbut"
      },
      {
        "driveId": "media/sujets/S-91/S91-08-printemps-saint-laurent-allies-innus-alg.jpg",
        "r2Url": "media/sujets/S-91/S91-08-printemps-saint-laurent-allies-innus-alg.jpg",
        "code": "08 · Allies Innus",
        "fileName": "S91-08-printemps-saint-laurent-allies-innus-alg.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Printemps sur le Saint-Laurent : allies Innus et Algonquins accostant en canots d'ecorce a Quebec",
        "labelEn": "Printemps sur le Saint-Laurent : allies Innus et Algonquins accostant en canots d'ecorce a Quebec"
      },
      {
        "driveId": "media/sujets/S-91/S91-09-jardins-quebec-culture-ble-pois-choux.jpg",
        "r2Url": "media/sujets/S-91/S91-09-jardins-quebec-culture-ble-pois-choux.jpg",
        "code": "09 · Jardins de Quebec",
        "fileName": "S91-09-jardins-quebec-culture-ble-pois-choux.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Jardins de Quebec : culture du ble, pois et choux au pied de la falaise du Cap Diamant",
        "labelEn": "Jardins de Quebec : culture du ble, pois et choux au pied de la falaise du Cap Diamant"
      },
      {
        "driveId": "media/sujets/S-91/S91-10-memoire-fondatrice-pied-cap-diamant-fleu.jpg",
        "r2Url": "media/sujets/S-91/S91-10-memoire-fondatrice-pied-cap-diamant-fleu.jpg",
        "code": "10 · Le fleuve Saint-La.",
        "fileName": "S91-10-memoire-fondatrice-pied-cap-diamant-fleu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire fondatrice au pied du Cap Diamant : le fleuve Saint-Laurent pris par les glaces a l'aube",
        "labelEn": "Memoire fondatrice au pied du Cap Diamant : le fleuve Saint-Laurent pris par les glaces a l'aube"
      }
    ],
    "code": "S-91",
    "title": "L'Habitation de Québec face au premier hiver",
    "collection": "Grands tournants & Révolutions",
    "themeKey": "turning",
    "question": "Comment un comptoir de bois serré au pied du cap Diamant a-t-il survécu au gel du fleuve et au scorbut grâce au remède d'arbre blanc transmis par les Autochtones ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Québec, vallée du Saint-Laurent, 1608–1635",
    "approach": "Ouvrir sur la planche gravée par Champlain en 1613, entrer dans la cour fermée sous la tempête de janvier, puis suivre la préparation de la décoction salvatrice d'annedda.",
    "site": "Place-Royale, Basse-Ville de Québec, Québec, Canada",
    "mapPlan": "Golfe du Saint-Laurent → rétrécissement de Kébec au cap Diamant → pointe de la Basse-Ville (46.8128, -71.2025).",
    "howTo": "Coupe de l'Habitation de 1608 (trois corps de logis en bois, galerie, magasin, pont-levis) et préparation de la décoction d'aiguilles et d'écorce d'annedda riche en vitamine C.",
    "lat": 46.8128,
    "lon": -71.2025,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-92/S92-01-extraction-fer-marais-charbonniers-dress.jpg",
        "r2Url": "media/sujets/S-92/S92-01-extraction-fer-marais-charbonniers-dress.jpg",
        "code": "01 · Extraction du fer",
        "fileName": "S92-01-extraction-fer-marais-charbonniers-dress.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Extraction du fer des marais et charbonniers dressant les meules de bois en Mauricie (v. 1740)",
        "labelEn": "Extraction du fer des marais et charbonniers dressant les meules de bois en Mauricie (v. 1740)"
      },
      {
        "driveId": "media/sujets/S-92/S92-02-moulage-sable-celebres-poeles-fonte-nouv.jpg",
        "r2Url": "media/sujets/S-92/S92-02-moulage-sable-celebres-poeles-fonte-nouv.jpg",
        "code": "02 · Moulage au sable",
        "fileName": "S92-02-moulage-sable-celebres-poeles-fonte-nouv.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moulage au sable des celebres poeles en fonte de Nouvelle-France et marmites (v. 1748)",
        "labelEn": "Moulage au sable des celebres poeles en fonte de Nouvelle-France et marmites (v. 1748)"
      },
      {
        "driveId": "media/sujets/S-92/S92-03-transport-hiver-traineaux-boeufs-chaland.jpg",
        "r2Url": "media/sujets/S-92/S92-03-transport-hiver-traineaux-boeufs-chaland.jpg",
        "code": "03 · Transport d'hiver",
        "fileName": "S92-03-transport-hiver-traineaux-boeufs-chaland.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport d'hiver : traineaux a boeufs et chalands livrant les poeles vers Trois-Rivieres",
        "labelEn": "Transport d'hiver : traineaux a boeufs et chalands livrant les poeles vers Trois-Rivieres"
      },
      {
        "driveId": "media/sujets/S-92/S92-04-vue-ensemble-forges-saint-maurice-activi.jpg",
        "r2Url": "media/sujets/S-92/S92-04-vue-ensemble-forges-saint-maurice-activi.jpg",
        "code": "04 · ★ Haut fourneau",
        "fileName": "S92-04-vue-ensemble-forges-saint-maurice-activi.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble des Forges du Saint-Maurice en activite : haut fourneau en pierre et Grande Maison",
        "labelEn": "Vue d'ensemble des Forges du Saint-Maurice en activite : haut fourneau en pierre et Grande Maison"
      },
      {
        "driveId": "media/sujets/S-92/S92-05-site-naturel-vallee-saint-maurice-1736.jpg",
        "r2Url": "media/sujets/S-92/S92-05-site-naturel-vallee-saint-maurice-1736.jpg",
        "code": "05 · Ruisseau rapide, f.",
        "fileName": "S92-05-site-naturel-vallee-saint-maurice-1736.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Site naturel de la vallee du Saint-Maurice (1736) : ruisseau rapide, foret et minerai des marais",
        "labelEn": "Site naturel de la vallee du Saint-Maurice (1736) : ruisseau rapide, foret et minerai des marais"
      },
      {
        "driveId": "media/sujets/S-92/S92-06-maitre-forges-pierre-francois-olivier-ve.jpg",
        "r2Url": "media/sujets/S-92/S92-06-maitre-forges-pierre-francois-olivier-ve.jpg",
        "code": "06 · Maitre de forges",
        "fileName": "S92-06-maitre-forges-pierre-francois-olivier-ve.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre de forges Pierre-Francois Olivier de Vezin inspectant le minerai de fer limonite (1738)",
        "labelEn": "Maitre de forges Pierre-Francois Olivier de Vezin inspectant le minerai de fer limonite (1738)"
      },
      {
        "driveId": "media/sujets/S-92/S92-07-grande-roue-hydraulique-bois-abritee-sa.jpg",
        "r2Url": "media/sujets/S-92/S92-07-grande-roue-hydraulique-bois-abritee-sa.jpg",
        "code": "07 · Grande roue hydrau.",
        "fileName": "S92-07-grande-roue-hydraulique-bois-abritee-sa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande roue hydraulique en bois abritee dans sa charpente contre le gel hivernal (1742)",
        "labelEn": "La grande roue hydraulique en bois abritee dans sa charpente contre le gel hivernal (1742)"
      },
      {
        "driveId": "media/sujets/S-92/S92-08-coulee-nocturne-fonte-fusion-pied-haut.jpg",
        "r2Url": "media/sujets/S-92/S92-08-coulee-nocturne-fonte-fusion-pied-haut.jpg",
        "code": "08 · Coulee nocturne",
        "fileName": "S92-08-coulee-nocturne-fonte-fusion-pied-haut.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coulee nocturne de la fonte en fusion au pied du haut fourneau en pierre du Saint-Maurice",
        "labelEn": "Coulee nocturne de la fonte en fusion au pied du haut fourneau en pierre du Saint-Maurice"
      },
      {
        "driveId": "media/sujets/S-92/S92-09-martinet-hydraulique-forge-basse-battage.jpg",
        "r2Url": "media/sujets/S-92/S92-09-martinet-hydraulique-forge-basse-battage.jpg",
        "code": "09 · Battage des barres",
        "fileName": "S92-09-martinet-hydraulique-forge-basse-battage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Martinet hydraulique de la forge basse : battage des barres de fer forge pour haches et clous",
        "labelEn": "Martinet hydraulique de la forge basse : battage des barres de fer forge pour haches et clous"
      },
      {
        "driveId": "media/sujets/S-92/S92-10-heritage-forges-saint-maurice-maconnerie.jpg",
        "r2Url": "media/sujets/S-92/S92-10-heritage-forges-saint-maurice-maconnerie.jpg",
        "code": "10 · Maconnerie de pier.",
        "fileName": "S92-10-heritage-forges-saint-maurice-maconnerie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Heritage des Forges du Saint-Maurice : maconnerie de pierre du haut fourneau dans la brume",
        "labelEn": "Heritage des Forges du Saint-Maurice : maconnerie de pierre du haut fourneau dans la brume"
      }
    ],
    "code": "S-92",
    "title": "Les Forges du Saint-Maurice",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment un ruisseau gardé hors gel, du charbon d'érable et du fer de tourbière ont-ils produit les premiers poêles en fonte qui ont transformé l'hiver canadien ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Vallée du Saint-Maurice, près de Trois-Rivières, Nouvelle-France, v. 1738–1760",
    "approach": "Suivre le minerai ramassé dans les marécages et le bois coupé en forêt jusqu'à la roue hydraulique abritée, puis assister à la coulée nocturne d'un poêle en fonte dans le sable.",
    "site": "Forges du Saint-Maurice, Trois-Rivières, Québec, Canada",
    "mapPlan": "Fleuve Saint-Laurent → rivière Saint-Maurice → ruisseau des Forges, tourbières ferrugineuses et forêts d'érables (46.4008, -72.6589).",
    "howTo": "Coupe fonctionnelle du haut fourneau de 1738 : chargement par la passerelle supérieure, soufflets de cuir actionnés par roue hydraulique couverte et coulée en moules de sable.",
    "lat": 46.4008,
    "lon": -72.6589,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-93/S93-01-chantier-ecorce-calfatage-gomme-epinette.jpg",
        "r2Url": "media/sujets/S-93/S93-01-chantier-ecorce-calfatage-gomme-epinette.jpg",
        "code": "01 · Chantier d'ecorce",
        "fileName": "S93-01-chantier-ecorce-calfatage-gomme-epinette.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chantier d'ecorce : calfatage a la gomme d'epinette d'un canot de maitre de onze metres",
        "labelEn": "Chantier d'ecorce : calfatage a la gomme d'epinette d'un canot de maitre de onze metres"
      },
      {
        "driveId": "media/sujets/S-93/S93-02-outillage-voyageurs-collier-portage-fron.jpg",
        "r2Url": "media/sujets/S-93/S93-02-outillage-voyageurs-collier-portage-fron.jpg",
        "code": "02 · Outillage des voya.",
        "fileName": "S93-02-outillage-voyageurs-collier-portage-fron.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage des voyageurs : collier de portage au front, ballots de 40 kg et aviron rouge",
        "labelEn": "Outillage des voyageurs : collier de portage au front, ballots de 40 kg et aviron rouge"
      },
      {
        "driveId": "media/sujets/S-93/S93-03-vue-ensemble-rendez-vous-ete-grand.jpg",
        "r2Url": "media/sujets/S-93/S93-03-vue-ensemble-rendez-vous-ete-grand.jpg",
        "code": "03 · ★ Palissade de ced.",
        "fileName": "S93-03-vue-ensemble-rendez-vous-ete-grand.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue d'ensemble du rendez-vous d'ete a Grand Portage : palissade de cedre et grands canots",
        "labelEn": "Vue d'ensemble du rendez-vous d'ete a Grand Portage : palissade de cedre et grands canots"
      },
      {
        "driveId": "media/sujets/S-93/S93-04-baie-grand-portage-lac-superieur-aube.jpg",
        "r2Url": "media/sujets/S-93/S93-04-baie-grand-portage-lac-superieur-aube.jpg",
        "code": "04 · Plage de galets",
        "fileName": "S93-04-baie-grand-portage-lac-superieur-aube.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Baie de Grand Portage sur le lac Superieur a l'aube (1795) : plage de galets et foret",
        "labelEn": "Baie de Grand Portage sur le lac Superieur a l'aube (1795) : plage de galets et foret"
      },
      {
        "driveId": "media/sujets/S-93/S93-05-guide-voyageur-commis-grand-depot-rondin.jpg",
        "r2Url": "media/sujets/S-93/S93-05-guide-voyageur-commis-grand-depot-rondin.jpg",
        "code": "05 · Guide voyageur",
        "fileName": "S93-05-guide-voyageur-commis-grand-depot-rondin.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Guide voyageur et commis au grand depot en rondins de Grand Portage verifiant les ballots",
        "labelEn": "Guide voyageur et commis au grand depot en rondins de Grand Portage verifiant les ballots"
      },
      {
        "driveId": "media/sujets/S-93/S93-06-sentier-quatorze-kilometres-grand-portag.jpg",
        "r2Url": "media/sujets/S-93/S93-06-sentier-quatorze-kilometres-grand-portag.jpg",
        "code": "06 · Portage de deux",
        "fileName": "S93-06-sentier-quatorze-kilometres-grand-portag.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur le sentier de quatorze kilometres de Grand Portage : portage de deux ballots au front",
        "labelEn": "Sur le sentier de quatorze kilometres de Grand Portage : portage de deux ballots au front"
      },
      {
        "driveId": "media/sujets/S-93/S93-07-navigation-synchronisee-douze-voyageurs.jpg",
        "r2Url": "media/sujets/S-93/S93-07-navigation-synchronisee-douze-voyageurs.jpg",
        "code": "07 · Navigation synchro.",
        "fileName": "S93-07-navigation-synchronisee-douze-voyageurs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Navigation synchronisee de douze voyageurs a la pagaie rouge sur les eaux du Bouclier",
        "labelEn": "Navigation synchronisee de douze voyageurs a la pagaie rouge sur les eaux du Bouclier"
      },
      {
        "driveId": "media/sujets/S-93/S93-08-bivouac-soir-canot-renverse-chaudron-poi.jpg",
        "r2Url": "media/sujets/S-93/S93-08-bivouac-soir-canot-renverse-chaudron-poi.jpg",
        "code": "08 · Chaudron de pois",
        "fileName": "S93-08-bivouac-soir-canot-renverse-chaudron-poi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Bivouac du soir sous le canot renverse : chaudron de pois au lard, pemmican et galette",
        "labelEn": "Bivouac du soir sous le canot renverse : chaudron de pois au lard, pemmican et galette"
      },
      {
        "driveId": "media/sujets/S-93/S93-09-echanges-entre-nations-ojibwe-voyageurs.jpg",
        "r2Url": "media/sujets/S-93/S93-09-echanges-entre-nations-ojibwe-voyageurs.jpg",
        "code": "09 · Peaux de castor,",
        "fileName": "S93-09-echanges-entre-nations-ojibwe-voyageurs.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Echanges entre nations Ojibwe et voyageurs : peaux de castor, riz sauvage et ecorce",
        "labelEn": "Echanges entre nations Ojibwe et voyageurs : peaux de castor, riz sauvage et ecorce"
      },
      {
        "driveId": "media/sujets/S-93/S93-10-memoire-grand-portage-sentier-forestier.jpg",
        "r2Url": "media/sujets/S-93/S93-10-memoire-grand-portage-sentier-forestier.jpg",
        "code": "10 · Memoire de Grand",
        "fileName": "S93-10-memoire-grand-portage-sentier-forestier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire de Grand Portage : le sentier forestier ancestral descendant vers le lac Superieur",
        "labelEn": "Memoire de Grand Portage : le sentier forestier ancestral descendant vers le lac Superieur"
      }
    ],
    "code": "S-93",
    "title": "Grand Portage et les canots de maître",
    "collection": "Ressources & Routes du monde",
    "themeKey": "resources",
    "question": "Comment un canot d'écorce de onze mètres assemblé sans clou transportait-il quatre tonnes de cargaison à travers trois mille kilomètres de rapides vers l'Ouest ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Rive nord-ouest du lac Supérieur et Bouclier canadien, v. 1785–1820",
    "approach": "Peser un ballot standard de quatre-vingt-dix livres, le charger dans un canot de maître de trente-six pieds, puis gravir à pied les quatorze kilomètres escarpés du Grand Portage.",
    "site": "Grand Portage / rivière Pigeon, côte nord-ouest du lac Supérieur, frontière Ontario",
    "mapPlan": "Montréal → rivière des Outaouais → baie Georgienne → lac Supérieur → sentier du Grand Portage vers le lac des Bois et l'Athabasca (48.0050, -89.5850).",
    "howTo": "Schéma logistique du canot de maître (11 m) : répartition des 60 ballots de 90 lb, cadence de 45 coups de pagaie/minute et mécanique de portage au collier frontal.",
    "lat": 48.005,
    "lon": -89.585,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-94/S94-01-outillage-lithique-niitsitapi-pointes-si.jpg",
        "r2Url": "media/sujets/S-94/S94-01-outillage-lithique-niitsitapi-pointes-si.jpg",
        "code": "01 · Pointes en silex,",
        "fileName": "S94-01-outillage-lithique-niitsitapi-pointes-si.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Outillage lithique Niitsitapi : pointes en silex, couteaux d'os et mailloches de pierre",
        "labelEn": "Outillage lithique Niitsitapi : pointes en silex, couteaux d'os et mailloches de pierre"
      },
      {
        "driveId": "media/sujets/S-94/S94-02-transport-pre-equestre-prairie-chiens-at.jpg",
        "r2Url": "media/sujets/S-94/S94-02-transport-pre-equestre-prairie-chiens-at.jpg",
        "code": "02 · Chiens atteles",
        "fileName": "S94-02-transport-pre-equestre-prairie-chiens-at.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transport pre-equestre sur la prairie : chiens atteles aux travois de perches en bois",
        "labelEn": "Transport pre-equestre sur la prairie : chiens atteles aux travois de perches en bois"
      },
      {
        "driveId": "media/sujets/S-94/S94-03-falaise-gres-head-smashed-in-dominant.jpg",
        "r2Url": "media/sujets/S-94/S94-03-falaise-gres-head-smashed-in-dominant.jpg",
        "code": "03 · ★ Falaise de gres",
        "fileName": "S94-03-falaise-gres-head-smashed-in-dominant.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Falaise de gres de Head-Smashed-In dominant la prairie au piemont des Rocheuses",
        "labelEn": "Falaise de gres de Head-Smashed-In dominant la prairie au piemont des Rocheuses"
      },
      {
        "driveId": "media/sujets/S-94/S94-04-aines-niitsitapi-coureur-bisons-peau-lou.jpg",
        "r2Url": "media/sujets/S-94/S94-04-aines-niitsitapi-coureur-bisons-peau-lou.jpg",
        "code": "04 · Aines Niitsitapi",
        "fileName": "S94-04-aines-niitsitapi-coureur-bisons-peau-lou.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aines Niitsitapi et coureur des bisons en peau de loup observant le vent sur le plateau",
        "labelEn": "Aines Niitsitapi et coureur des bisons en peau de loup observant le vent sur le plateau"
      },
      {
        "driveId": "media/sujets/S-94/S94-05-amenagement-couloirs-rabattage-alignemen.jpg",
        "r2Url": "media/sujets/S-94/S94-05-amenagement-couloirs-rabattage-alignemen.jpg",
        "code": "05 · Alignements de cai.",
        "fileName": "S94-05-amenagement-couloirs-rabattage-alignemen.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Amenagement des couloirs de rabattage : alignements de cairns de pierre et broussailles",
        "labelEn": "Amenagement des couloirs de rabattage : alignements de cairns de pierre et broussailles"
      },
      {
        "driveId": "media/sujets/S-94/S94-06-grand-saut-head-smashed-in-rabattage.jpg",
        "r2Url": "media/sujets/S-94/S94-06-grand-saut-head-smashed-in-rabattage.jpg",
        "code": "06 · Rabattage pre-eque.",
        "fileName": "S94-06-grand-saut-head-smashed-in-rabattage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Le grand saut de Head-Smashed-In : rabattage pre-equestre a pied entre les cairns",
        "labelEn": "Le grand saut de Head-Smashed-In : rabattage pre-equestre a pied entre les cairns"
      },
      {
        "driveId": "media/sujets/S-94/S94-07-campement-tipis-peaux-bison-cousues-pied.jpg",
        "r2Url": "media/sujets/S-94/S94-07-campement-tipis-peaux-bison-cousues-pied.jpg",
        "code": "07 · Campement de tipis",
        "fileName": "S94-07-campement-tipis-peaux-bison-cousues-pied.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement de tipis en peaux de bison cousues au pied de la falaise (sans aucun cheval)",
        "labelEn": "Campement de tipis en peaux de bison cousues au pied de la falaise (sans aucun cheval)"
      },
      {
        "driveId": "media/sujets/S-94/S94-08-fabrication-pemmican-viande-sechee-claie.jpg",
        "r2Url": "media/sujets/S-94/S94-08-fabrication-pemmican-viande-sechee-claie.jpg",
        "code": "08 · Fabrication du pem.",
        "fileName": "S94-08-fabrication-pemmican-viande-sechee-claie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fabrication du pemmican : viande sechee sur claies, suif fondu et baies d'amelanchier",
        "labelEn": "Fabrication du pemmican : viande sechee sur claies, suif fondu et baies d'amelanchier"
      },
      {
        "driveId": "media/sujets/S-94/S94-09-ebullition-pierre-chaude-fosse-tapissee.jpg",
        "r2Url": "media/sujets/S-94/S94-09-ebullition-pierre-chaude-fosse-tapissee.jpg",
        "code": "09 · Ebullition",
        "fileName": "S94-09-ebullition-pierre-chaude-fosse-tapissee.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ebullition a la pierre chaude dans une fosse tapissee de peau au campement des Plaines",
        "labelEn": "Ebullition a la pierre chaude dans une fosse tapissee de peau au campement des Plaines"
      },
      {
        "driveId": "media/sujets/S-94/S94-10-trois-millenaires-memoire-niitsitapi-esc.jpg",
        "r2Url": "media/sujets/S-94/S94-10-trois-millenaires-memoire-niitsitapi-esc.jpg",
        "code": "10 · L'escarpement de H.",
        "fileName": "S94-10-trois-millenaires-memoire-niitsitapi-esc.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Trois millenaires de memoire Niitsitapi : l'escarpement de Head-Smashed-In a l'aube",
        "labelEn": "Trois millenaires de memoire Niitsitapi : l'escarpement de Head-Smashed-In a l'aube"
      }
    ],
    "code": "S-94",
    "title": "Head-Smashed-In Buffalo Jump",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment les nations Niitsitapi guidaient-elles des centaines de bisons sur des kilomètres grâce au vent, au relief caché et à des lignes de pierres bien avant l'arrivée du cheval ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Piémont des Rocheuses (Porcupine Hills), Alberta, v. 1200–1700 (période pré-équestre)",
    "approach": "Partir du bassin de pâturage à l'aube, suivre les coureurs à pied le long des couloirs de cairns jusqu'à la rupture invisible de la falaise, puis descendre au camp de fabrication du pemmican.",
    "site": "Head-Smashed-In Buffalo Jump, près de Fort Macleod, Alberta, Canada",
    "mapPlan": "Plaines de l'Ouest → contreforts des Rocheuses → plateau des Porcupine Hills et escarpement de grès (49.7061, -113.6244).",
    "howTo": "Coupe topographique et éolienne de la chasse : bassin de rassemblement sous le vent, entonnoir de cairns sur 10 km, faux horizon masquant la chute de 11 m et chaîne du pemmican.",
    "lat": 49.7061,
    "lon": -113.6244,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-95/S95-01-vallee-milk-river-aisinai-pi-cheminees.jpg",
        "r2Url": "media/sujets/S-95/S95-01-vallee-milk-river-aisinai-pi-cheminees.jpg",
        "code": "01 · ★ Cheminees de fee",
        "fileName": "S95-01-vallee-milk-river-aisinai-pi-cheminees.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vallee de la Milk River a Aisinai'pi : cheminees de fee hoodoos en gres ocre",
        "labelEn": "Vallee de la Milk River a Aisinai'pi : cheminees de fee hoodoos en gres ocre"
      },
      {
        "driveId": "media/sujets/S-95/S95-02-aines-niitsitapi-devant-paroi-sacree-gre.jpg",
        "r2Url": "media/sujets/S-95/S95-02-aines-niitsitapi-devant-paroi-sacree-gre.jpg",
        "code": "02 · Aines Niitsitapi d.",
        "fileName": "S95-02-aines-niitsitapi-devant-paroi-sacree-gre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aines Niitsitapi devant une paroi sacree de gres au lever du soleil",
        "labelEn": "Aines Niitsitapi devant une paroi sacree de gres au lever du soleil"
      },
      {
        "driveId": "media/sujets/S-95/S95-03-gravure-rupestre-piquetage-burin-pierre.jpg",
        "r2Url": "media/sujets/S-95/S95-03-gravure-rupestre-piquetage-burin-pierre.jpg",
        "code": "03 · Gravure rupestre",
        "fileName": "S95-03-gravure-rupestre-piquetage-burin-pierre.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gravure rupestre par piquetage au burin de pierre dure sur la falaise d'Aisinai'pi",
        "labelEn": "Gravure rupestre par piquetage au burin de pierre dure sur la falaise d'Aisinai'pi"
      },
      {
        "driveId": "media/sujets/S-95/S95-04-preparation-pigment-ocre-rouge-broye-mor.jpg",
        "r2Url": "media/sujets/S-95/S95-04-preparation-pigment-ocre-rouge-broye-mor.jpg",
        "code": "04 · Preparation du pig.",
        "fileName": "S95-04-preparation-pigment-ocre-rouge-broye-mor.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Preparation du pigment d'ocre rouge broye au mortier de pierre avec graisse",
        "labelEn": "Preparation du pigment d'ocre rouge broye au mortier de pierre avec graisse"
      },
      {
        "driveId": "media/sujets/S-95/S95-05-grande-paroi-historiee-aisinai-pi-guerri.jpg",
        "r2Url": "media/sujets/S-95/S95-05-grande-paroi-historiee-aisinai-pi-guerri.jpg",
        "code": "05 · Guerriers a pied,",
        "fileName": "S95-05-grande-paroi-historiee-aisinai-pi-guerri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grande paroi historiée d'Aisinai'pi : guerriers a pied, boucliers ronds et bisons",
        "labelEn": "Grande paroi historiée d'Aisinai'pi : guerriers a pied, boucliers ronds et bisons"
      },
      {
        "driveId": "media/sujets/S-95/S95-06-application-doigt-motifs-ocre-rouge-abri.jpg",
        "r2Url": "media/sujets/S-95/S95-06-application-doigt-motifs-ocre-rouge-abri.jpg",
        "code": "06 · Application au doi.",
        "fileName": "S95-06-application-doigt-motifs-ocre-rouge-abri.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Application au doigt de motifs a l'ocre rouge sur l'abri sous roche",
        "labelEn": "Application au doigt de motifs a l'ocre rouge sur l'abri sous roche"
      },
      {
        "driveId": "media/sujets/S-95/S95-07-campement-niitsitapi-tipis-peaux-bison-c.jpg",
        "r2Url": "media/sujets/S-95/S95-07-campement-niitsitapi-tipis-peaux-bison-c.jpg",
        "code": "07 · Campement Niitsita.",
        "fileName": "S95-07-campement-niitsitapi-tipis-peaux-bison-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement Niitsitapi de tipis en peaux de bison dans la coulee abritee",
        "labelEn": "Campement Niitsitapi de tipis en peaux de bison dans la coulee abritee"
      },
      {
        "driveId": "media/sujets/S-95/S95-08-transmission-orale-aine-expliquant-recit.jpg",
        "r2Url": "media/sujets/S-95/S95-08-transmission-orale-aine-expliquant-recit.jpg",
        "code": "08 · Transmission orale",
        "fileName": "S95-08-transmission-orale-aine-expliquant-recit.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transmission orale : aine expliquant les recits graves aux jeunes du clan",
        "labelEn": "Transmission orale : aine expliquant les recits graves aux jeunes du clan"
      },
      {
        "driveId": "media/sujets/S-95/S95-09-deplacement-saisonnier-long-milk-river-c.jpg",
        "r2Url": "media/sujets/S-95/S95-09-deplacement-saisonnier-long-milk-river-c.jpg",
        "code": "09 · Deplacement saison.",
        "fileName": "S95-09-deplacement-saisonnier-long-milk-river-c.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Deplacement saisonnier le long de la Milk River avec chiens et travois de bois",
        "labelEn": "Deplacement saisonnier le long de la Milk River avec chiens et travois de bois"
      },
      {
        "driveId": "media/sujets/S-95/S95-10-memoire-millenaire-aisinai-pi-lumiere-do.jpg",
        "r2Url": "media/sujets/S-95/S95-10-memoire-millenaire-aisinai-pi-lumiere-do.jpg",
        "code": "10 · Lumiere dorée",
        "fileName": "S95-10-memoire-millenaire-aisinai-pi-lumiere-do.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire millenaire d'Aisinai'pi : lumiere dorée sur les hoodoos et les gravures",
        "labelEn": "Memoire millenaire d'Aisinai'pi : lumiere dorée sur les hoodoos et les gravures"
      }
    ],
    "code": "S-95",
    "title": "Áísínai'pi · Les falaises gravées Niitsitapi",
    "collection": "Mythologies, Légendes & Sanctuaires",
    "themeKey": "myths",
    "question": "Pourquoi des générations d'aînés et de voyageurs Niitsitapi venaient-elles graver leurs visions et leurs récits dans les cheminées de grès de la rivière Milk ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Vallée de la rivière Milk (Writing-on-Stone), sud de l'Alberta, v. 1000–1750",
    "approach": "Suivre le méandre encaissé bordé de cheminées de fée face aux collines Sweetgrass, puis approcher à quelques centimètres du grès tendre où la pointe d'os trace un grand bouclier sacré.",
    "site": "Áísínai'pi (Writing-on-Stone), vallée de la rivière Milk, Alberta, Canada",
    "mapPlan": "Prairies du Sud de l'Alberta → coulée de la rivière Milk → labyrinthe de hoodoos face aux collines Sweetgrass / Katoyissiks (49.0803, -111.6172).",
    "howTo": "Lecture iconographique comparée d'une paroi de grès : technique d'incision et peinture à l'ocre, symbolique des boucliers protecteurs et préservation géologique sous surplomb.",
    "lat": 49.0803,
    "lon": -111.6172,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-96/S96-01-convoi-charrettes-riviere-rouge-tirees-b.jpg",
        "r2Url": "media/sujets/S-96/S96-01-convoi-charrettes-riviere-rouge-tirees-b.jpg",
        "code": "01 · Convoi de charrett.",
        "fileName": "S96-01-convoi-charrettes-riviere-rouge-tirees-b.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Convoi de charrettes de la riviere Rouge tirees par des boeufs sur la piste",
        "labelEn": "Convoi de charrettes de la riviere Rouge tirees par des boeufs sur la piste"
      },
      {
        "driveId": "media/sujets/S-96/S96-02-traversee-gue-riviere-roues-demontees-fl.jpg",
        "r2Url": "media/sujets/S-96/S96-02-traversee-gue-riviere-roues-demontees-fl.jpg",
        "code": "02 · Roues demontees fl.",
        "fileName": "S96-02-traversee-gue-riviere-roues-demontees-fl.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traversee a gue d'une riviere : roues demontees flottant sous la charrette en radeau",
        "labelEn": "Traversee a gue d'une riviere : roues demontees flottant sous la charrette en radeau"
      },
      {
        "driveId": "media/sujets/S-96/S96-03-charron-metis-assemblant-roue-charrette.jpg",
        "r2Url": "media/sujets/S-96/S96-03-charron-metis-assemblant-roue-charrette.jpg",
        "code": "03 · Charron Metis asse.",
        "fileName": "S96-03-charron-metis-assemblant-roue-charrette.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charron Metis assemblant une roue de charrette en chene cheville sans aucun fer",
        "labelEn": "Charron Metis assemblant une roue de charrette en chene cheville sans aucun fer"
      },
      {
        "driveId": "media/sujets/S-96/S96-04-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
        "r2Url": "media/sujets/S-96/S96-04-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
        "code": "04 · ★ Lots riverains e.",
        "fileName": "S96-04-riviere-saskatchewan-sud-batoche-1880-lo.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Riviere Saskatchewan Sud a Batoche (1880) : lots riverains etroits et prairie",
        "labelEn": "Riviere Saskatchewan Sud a Batoche (1880) : lots riverains etroits et prairie"
      },
      {
        "driveId": "media/sujets/S-96/S96-05-guides-familles-metis-capot-laine-ceintu.jpg",
        "r2Url": "media/sujets/S-96/S96-05-guides-familles-metis-capot-laine-ceintu.jpg",
        "code": "05 · Guides et familles",
        "fileName": "S96-05-guides-familles-metis-capot-laine-ceintu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Guides et familles Metis en capot de laine et ceinture flechee a Batoche",
        "labelEn": "Guides et familles Metis en capot de laine et ceinture flechee a Batoche"
      },
      {
        "driveId": "media/sujets/S-96/S96-06-ligature-jantes-cuir-vert-bison-shaganap.jpg",
        "r2Url": "media/sujets/S-96/S96-06-ligature-jantes-cuir-vert-bison-shaganap.jpg",
        "code": "06 · Ligature des jantes",
        "fileName": "S96-06-ligature-jantes-cuir-vert-bison-shaganap.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ligature des jantes en cuir vert de bison shaganappi et essieu de bois",
        "labelEn": "Ligature des jantes en cuir vert de bison shaganappi et essieu de bois"
      },
      {
        "driveId": "media/sujets/S-96/S96-07-maison-metisse-pieces-pieces-blanchie-ch.jpg",
        "r2Url": "media/sujets/S-96/S96-07-maison-metisse-pieces-pieces-blanchie-ch.jpg",
        "code": "07 · Maison Metisse",
        "fileName": "S96-07-maison-metisse-pieces-pieces-blanchie-ch.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maison Metisse en pieces sur pieces blanchie a la chaux sur la rive de Batoche",
        "labelEn": "Maison Metisse en pieces sur pieces blanchie a la chaux sur la rive de Batoche"
      },
      {
        "driveId": "media/sujets/S-96/S96-08-cuisine-familiale-metisse-cuisson-banniq.jpg",
        "r2Url": "media/sujets/S-96/S96-08-cuisine-familiale-metisse-cuisson-banniq.jpg",
        "code": "08 · Cuisine familiale.",
        "fileName": "S96-08-cuisine-familiale-metisse-cuisson-banniq.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine familiale Metisse : cuisson de la bannique, pemmican et the autour du poele",
        "labelEn": "Cuisine familiale Metisse : cuisson de la bannique, pemmican et the autour du poele"
      },
      {
        "driveId": "media/sujets/S-96/S96-09-soiree-communautaire-batoche-violon-trad.jpg",
        "r2Url": "media/sujets/S-96/S96-09-soiree-communautaire-batoche-violon-trad.jpg",
        "code": "09 · Violon traditionnel",
        "fileName": "S96-09-soiree-communautaire-batoche-violon-trad.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Soiree communautaire a Batoche : violon traditionnel et gigue de la riviere Rouge",
        "labelEn": "Soiree communautaire a Batoche : violon traditionnel et gigue de la riviere Rouge"
      },
      {
        "driveId": "media/sujets/S-96/S96-10-empreinte-historique-prairie-sillons-pro.jpg",
        "r2Url": "media/sujets/S-96/S96-10-empreinte-historique-prairie-sillons-pro.jpg",
        "code": "10 · Sillons profonds",
        "fileName": "S96-10-empreinte-historique-prairie-sillons-pro.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Empreinte historique sur la prairie : sillons profonds de la piste de Carlton a l'aube",
        "labelEn": "Empreinte historique sur la prairie : sillons profonds de la piste de Carlton a l'aube"
      }
    ],
    "code": "S-96",
    "title": "Batoche et les charrettes de la rivière Rouge",
    "collection": "Vie quotidienne & Métiers",
    "themeKey": "daily",
    "question": "Comment les familles métisses avaient-elles dessiné leurs terres en longs rubans riverains et conçu une charrette sans une seule pièce de fer réparable au milieu de la prairie ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Vallée de la rivière Saskatchewan Sud, Saskatchewan, v. 1875–1885",
    "approach": "Partir de la rive de la Saskatchewan Sud pour lire l'alignement des lots riverains, entrer dans une maison en rondins blanchis à la chaux, puis démonter une roue en bois et cuir cru.",
    "site": "Batoche, rivière Saskatchewan Sud, Saskatchewan, Canada",
    "mapPlan": "Plaines centrales → rivière Rouge → piste Carlton → lots riverains étroits de Batoche sur la Saskatchewan Sud (52.7539, -106.1167).",
    "howTo": "Double schéma : 1) Cadastre métis en longs rubans riverains (eau + bois + foin + voisinage) vs grille carrée ; 2) Roue évasée 100 % bois et cuir cru serré au séchage sans fer.",
    "lat": 52.7539,
    "lon": -106.1167,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-97/S97-01-maitre-sculpteur-haida-chef-cape-ecorce.jpg",
        "r2Url": "media/sujets/S-97/S97-01-maitre-sculpteur-haida-chef-cape-ecorce.jpg",
        "code": "01 · Maitre sculpteur H.",
        "fileName": "S97-01-maitre-sculpteur-haida-chef-cape-ecorce.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre sculpteur Haida et chef en cape d'ecorce de cedre devant un tronc de thuya",
        "labelEn": "Maitre sculpteur Haida et chef en cape d'ecorce de cedre devant un tronc de thuya"
      },
      {
        "driveId": "media/sujets/S-97/S97-02-anse-abritee-sgang-gwaay-haida-gwaii.jpg",
        "r2Url": "media/sujets/S-97/S97-02-anse-abritee-sgang-gwaay-haida-gwaii.jpg",
        "code": "02 · ★ Plage, brume pac.",
        "fileName": "S97-02-anse-abritee-sgang-gwaay-haida-gwaii.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Anse abritee de SGang Gwaay a Haida Gwaii : plage, brume pacifique et cedres geants",
        "labelEn": "Anse abritee de SGang Gwaay a Haida Gwaii : plage, brume pacifique et cedres geants"
      },
      {
        "driveId": "media/sujets/S-97/S97-03-sculpture-herminette-grand-mat-totemique.jpg",
        "r2Url": "media/sujets/S-97/S97-03-sculpture-herminette-grand-mat-totemique.jpg",
        "code": "03 · Sculpture a l'herm.",
        "fileName": "S97-03-sculpture-herminette-grand-mat-totemique.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sculpture a l'herminette d'un grand mat totemique en cedre rouge sur la greve",
        "labelEn": "Sculpture a l'herminette d'un grand mat totemique en cedre rouge sur la greve"
      },
      {
        "driveId": "media/sujets/S-97/S97-04-levage-collectif-mat-frontal-sculpte-cab.jpg",
        "r2Url": "media/sujets/S-97/S97-04-levage-collectif-mat-frontal-sculpte-cab.jpg",
        "code": "04 · Levage collectif d.",
        "fileName": "S97-04-levage-collectif-mat-frontal-sculpte-cab.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Levage collectif d'un mat frontal sculpte avec cables de cedre et etais cales",
        "labelEn": "Levage collectif d'un mat frontal sculpte avec cables de cedre et etais cales"
      },
      {
        "driveId": "media/sujets/S-97/S97-05-alignement-monumental-sgang-gwaay-face-o.jpg",
        "r2Url": "media/sujets/S-97/S97-05-alignement-monumental-sgang-gwaay-face-o.jpg",
        "code": "05 · Maisons en cedre",
        "fileName": "S97-05-alignement-monumental-sgang-gwaay-face-o.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Alignement monumental de SGang Gwaay face a l'ocean : maisons en cedre et mats",
        "labelEn": "Alignement monumental de SGang Gwaay face a l'ocean : maisons en cedre et mats"
      },
      {
        "driveId": "media/sujets/S-97/S97-06-faconnage-vapeur-grande-pirogue-monoxyle.jpg",
        "r2Url": "media/sujets/S-97/S97-06-faconnage-vapeur-grande-pirogue-monoxyle.jpg",
        "code": "06 · Faconnage",
        "fileName": "S97-06-faconnage-vapeur-grande-pirogue-monoxyle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Faconnage a la vapeur d'une grande pirogue monoxyle Haida en cedre rouge",
        "labelEn": "Faconnage a la vapeur d'une grande pirogue monoxyle Haida en cedre rouge"
      },
      {
        "driveId": "media/sujets/S-97/S97-07-interieur-grande-maison-haida-fosse-grad.jpg",
        "r2Url": "media/sujets/S-97/S97-07-interieur-grande-maison-haida-fosse-grad.jpg",
        "code": "07 · Fosse a gradins,",
        "fileName": "S97-07-interieur-grande-maison-haida-fosse-grad.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Interieur d'une grande maison Haida : fosse a gradins, foyer et coffres cintres",
        "labelEn": "Interieur d'une grande maison Haida : fosse a gradins, foyer et coffres cintres"
      },
      {
        "driveId": "media/sujets/S-97/S97-08-tissage-chapeaux-racines-epinette-fumage.jpg",
        "r2Url": "media/sujets/S-97/S97-08-tissage-chapeaux-racines-epinette-fumage.jpg",
        "code": "08 · Tissage de chapeaux",
        "fileName": "S97-08-tissage-chapeaux-racines-epinette-fumage.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tissage de chapeaux en racines d'epinette et fumage du saumon et du fletan",
        "labelEn": "Tissage de chapeaux en racines d'epinette et fumage du saumon et du fletan"
      },
      {
        "driveId": "media/sujets/S-97/S97-09-flottille-grandes-pirogues-haida-cedre-a.jpg",
        "r2Url": "media/sujets/S-97/S97-09-flottille-grandes-pirogues-haida-cedre-a.jpg",
        "code": "09 · Flottille de grand.",
        "fileName": "S97-09-flottille-grandes-pirogues-haida-cedre-a.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Flottille de grandes pirogues Haida en cedre accostant a SGang Gwaay",
        "labelEn": "Flottille de grandes pirogues Haida en cedre accostant a SGang Gwaay"
      },
      {
        "driveId": "media/sujets/S-97/S97-10-memoire-millenaire-sgang-gwaay-mats-mort.jpg",
        "r2Url": "media/sujets/S-97/S97-10-memoire-millenaire-sgang-gwaay-mats-mort.jpg",
        "code": "10 · Mats mortuaires pa.",
        "fileName": "S97-10-memoire-millenaire-sgang-gwaay-mats-mort.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Memoire millenaire de SGang Gwaay : mats mortuaires patines dans la brume",
        "labelEn": "Memoire millenaire de SGang Gwaay : mats mortuaires patines dans la brume"
      }
    ],
    "code": "S-97",
    "title": "SGang Gwaay · Grandes maisons de cèdre haïdas",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "Comment les maîtres charpentiers haïdas fendaient-ils des cèdres géants pour ériger d'immenses demeures familiales sculptées face aux tempêtes du Pacifique sans scie d'acier ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Île Anthony (SGang Gwaay), archipel Haida Gwaii, Colombie-Britannique, v. 1750–1850",
    "approach": "Arriver en pirogue de cèdre monoxyle dans l'anse abritée, longer la rangée monumentale de mâts et de pignons face à la mer, puis entrer autour du foyer encaissé un soir d'hiver.",
    "site": "SGang Gwaay (Ninstints), sud de Haida Gwaii, Colombie-Britannique, Canada",
    "mapPlan": "Océan Pacifique Nord → détroit d'Hécate → pointe sud de Haida Gwaii → anse abritée de SGang Gwaay (52.0986, -131.2219).",
    "howTo": "Ingénierie du cèdre rouge géant : débitage de madriers avec coins en bois d'if et maillets de pierre, charpente à poutres massives emboîtées sans clous et pliage d'une boîte étanche à la vapeur.",
    "lat": 52.0986,
    "lon": -131.2219,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [
      {
        "driveId": "media/sujets/S-98/S98-01-charpente-automne-qarmaq-cotes-baleine-b.jpg",
        "r2Url": "media/sujets/S-98/S98-01-charpente-automne-qarmaq-cotes-baleine-b.jpg",
        "code": "01 · Cotes de baleine",
        "fileName": "S98-01-charpente-automne-qarmaq-cotes-baleine-b.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Schema/Carte 2D",
        "labelFr": "Charpente d'automne d'un qarmaq : cotes de baleine boreale sur mur de pierre",
        "labelEn": "Charpente d'automne d'un qarmaq : cotes de baleine boreale sur mur de pierre"
      },
      {
        "driveId": "media/sujets/S-98/S98-02-decoupe-pose-spirale-blocs-neige-iglu.jpg",
        "r2Url": "media/sujets/S-98/S98-02-decoupe-pose-spirale-blocs-neige-iglu.jpg",
        "code": "02 · Decoupe et pose",
        "fileName": "S98-02-decoupe-pose-spirale-blocs-neige-iglu.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Decoupe et pose en spirale des blocs de neige d'un iglu au couteau d'ivoire pana",
        "labelEn": "Decoupe et pose en spirale des blocs de neige d'un iglu au couteau d'ivoire pana"
      },
      {
        "driveId": "media/sujets/S-98/S98-03-assemblage-traineau-qamutiik-patins-reli.jpg",
        "r2Url": "media/sujets/S-98/S98-03-assemblage-traineau-qamutiik-patins-reli.jpg",
        "code": "03 · Patins relies",
        "fileName": "S98-03-assemblage-traineau-qamutiik-patins-reli.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblage d'un traineau qamutiik : patins relies par des lanieres de cuir",
        "labelEn": "Assemblage d'un traineau qamutiik : patins relies par des lanieres de cuir"
      },
      {
        "driveId": "media/sujets/S-98/S98-04-littoral-arctique-igloolik-nunavut-terra.jpg",
        "r2Url": "media/sujets/S-98/S98-04-littoral-arctique-igloolik-nunavut-terra.jpg",
        "code": "04 · ★ Terrasses de gra.",
        "fileName": "S98-04-littoral-arctique-igloolik-nunavut-terra.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Littoral arctique d'Igloolik au Nunavut : terrasses de gravier et banquise",
        "labelEn": "Littoral arctique d'Igloolik au Nunavut : terrasses de gravier et banquise"
      },
      {
        "driveId": "media/sujets/S-98/S98-05-aines-inuit-igloolik-parkas-caribou-cous.jpg",
        "r2Url": "media/sujets/S-98/S98-05-aines-inuit-igloolik-parkas-caribou-cous.jpg",
        "code": "05 · Aines Inuit d'Iglo.",
        "fileName": "S98-05-aines-inuit-igloolik-parkas-caribou-cous.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aines Inuit d'Igloolik en parkas de caribou cousus au tendon face a la glace",
        "labelEn": "Aines Inuit d'Igloolik en parkas de caribou cousus au tendon face a la glace"
      },
      {
        "driveId": "media/sujets/S-98/S98-06-campement-hivernal-igloolik-crepuscule-p.jpg",
        "r2Url": "media/sujets/S-98/S98-06-campement-hivernal-igloolik-crepuscule-p.jpg",
        "code": "06 · Domes d'iglus lumi.",
        "fileName": "S98-06-campement-hivernal-igloolik-crepuscule-p.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement hivernal d'Igloolik au crepuscule polaire : domes d'iglus lumineux",
        "labelEn": "Campement hivernal d'Igloolik au crepuscule polaire : domes d'iglus lumineux"
      },
      {
        "driveId": "media/sujets/S-98/S98-07-lampe-qulliq-steatite-flamme-huile-phoqu.jpg",
        "r2Url": "media/sujets/S-98/S98-07-lampe-qulliq-steatite-flamme-huile-phoqu.jpg",
        "code": "07 · Flamme d'huile",
        "fileName": "S98-07-lampe-qulliq-steatite-flamme-huile-phoqu.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La lampe qulliq en steatite : flamme d'huile de phoque et meche de linaigrette",
        "labelEn": "La lampe qulliq en steatite : flamme d'huile de phoque et meche de linaigrette"
      },
      {
        "driveId": "media/sujets/S-98/S98-08-couture-etanche-bottes-kamik-peau-phoque.jpg",
        "r2Url": "media/sujets/S-98/S98-08-couture-etanche-bottes-kamik-peau-phoque.jpg",
        "code": "08 · Couture etanche",
        "fileName": "S98-08-couture-etanche-bottes-kamik-peau-phoque.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Couture etanche des bottes kamik en peau de phoque a l'aiguille d'os",
        "labelEn": "Couture etanche des bottes kamik en peau de phoque a l'aiguille d'os"
      },
      {
        "driveId": "media/sujets/S-98/S98-09-attelage-eventail-chiens-inuit-repos-dev.jpg",
        "r2Url": "media/sujets/S-98/S98-09-attelage-eventail-chiens-inuit-repos-dev.jpg",
        "code": "09 · Attelage en eventa.",
        "fileName": "S98-09-attelage-eventail-chiens-inuit-repos-dev.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Attelage en eventail de chiens Inuit au repos devant le qamutiik sur banquise",
        "labelEn": "Attelage en eventail de chiens Inuit au repos devant le qamutiik sur banquise"
      },
      {
        "driveId": "media/sujets/S-98/S98-10-quatre-millenaires-igloolik-cercles-pier.jpg",
        "r2Url": "media/sujets/S-98/S98-10-quatre-millenaires-igloolik-cercles-pier.jpg",
        "code": "10 · Cercles de pierres",
        "fileName": "S98-10-quatre-millenaires-igloolik-cercles-pier.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Quatre millenaires a Igloolik : cercles de pierres et os de baleine au soleil bas",
        "labelEn": "Quatre millenaires a Igloolik : cercles de pierres et os de baleine au soleil bas"
      }
    ],
    "code": "S-98",
    "title": "Igloolik · Qarmaq, iglou et flamme du qulliq",
    "collection": "Grandes prouesses & Ingénierie",
    "themeKey": "prowess",
    "question": "Comment garder une demeure lumineuse et tempérée par moins quarante degrés au-delà de la limite des arbres, grâce à la neige durcie par le vent, aux os de baleine et à une lampe de pierre ?",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "Île d'Igloolik, bassin de Foxe, Nunavut, v. 1300–1800",
    "approach": "Passer de la nuit polaire balayée par le blizzard à la lueur dorée du qulliq à l'intérieur d'un qarmaq à charpente de baleine et d'un iglou de chasse, en suivant le flux de chaleur.",
    "site": "Igloolik, bassin de Foxe, Nunavut, Canada",
    "mapPlan": "Arctique canadien → détroit d'Hudson → bassin de Foxe et polynies libres de glace d'Igloolik (69.3761, -81.7997).",
    "howTo": "Coupe thermodynamique d'un iglou et d'un qarmaq : dôme caténaire en spirale, tunnel d'entrée en siphon piégeant l'air froid en bas, glaçage isolant interne et bilan thermique du qulliq.",
    "lat": 69.3761,
    "lon": -81.7997,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [],
    "code": "S-137",
    "title": "Port-Royal (1605) et l'alliance de Membertou",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 18
  },
  {
    "shots": [],
    "code": "S-138",
    "title": "1755 · Fort Beauséjour et l'Odyssée du Grand Dérangement",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 19
  },
  {
    "shots": [],
    "code": "S-139",
    "title": "La Grande Paix de Montréal (1701)",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 20
  },
  {
    "shots": [],
    "code": "S-140",
    "title": "L'atelier de Gutenberg et la presse à caractères mobiles",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 21
  },
  {
    "shots": [],
    "code": "S-141",
    "title": "Les bibliothèques du désert et manuscrits de Tombouctou",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 22
  },
  {
    "shots": [],
    "code": "S-142",
    "title": "Q'eswachaka · Le pont suspendu inca tissé en herbe",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 23
  },
  {
    "shots": [],
    "code": "S-143",
    "title": "Port-Royal (1605) et l'alliance de Membertou",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 24
  },
  {
    "shots": [],
    "code": "S-144",
    "title": "1755 · Fort Beauséjour et le Grand Dérangement",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 25
  },
  {
    "shots": [],
    "code": "S-145",
    "title": "La Grande Paix de Montréal (1701)",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 26
  },
  {
    "shots": [],
    "code": "S-146",
    "title": "L'atelier de Gutenberg (v. 1450)",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 27
  },
  {
    "shots": [],
    "code": "S-147",
    "title": "Les manuscrits de Tombouctou",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 28
  },
  {
    "shots": [],
    "code": "S-148",
    "title": "Q'eswachaka · Le pont inca tissé en herbe",
    "collection": "Cités & Civilisations anciennes",
    "themeKey": "civilizations",
    "question": "",
    "favoriteRank": "",
    "addedToProd": false,
    "eraPlace": "",
    "approach": "",
    "site": "",
    "mapPlan": "",
    "howTo": "",
    "lat": 25.0,
    "lon": 15.0,
    "linkedPlaceId": null,
    "baseHearts": 29
  }
];
const EXTRA_PLACES = [
  {
    "id": "shibam",
    "subjectCode": "S-80",
    "code": "N°7",
    "lat": 15.9269,
    "lon": 48.6267,
    "unesco": "UNESCO 192",
    "themeKey": "prowess",
    "eraKey": "renaissance",
    "baseHearts": 54,
    "keywords": "shibam yemen hadramaout terre crue gratte ciel desert brique soleil chaux architecture",
    "shots": [
      {
        "driveId": "media/sujets/S-80/S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "r2Url": "media/sujets/S-80/S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "code": "01 · Artisans et bâtiss.",
        "fileName": "S80-01-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-80/S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "r2Url": "media/sujets/S-80/S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "code": "02 · Caravane de dromad.",
        "fileName": "S80-02-caravane-dromadaires-anes-livrant-poutre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caravane de dromadaires et d'anes livrant poutres d'ilb et chaux devant la porte fortifiee de Shibam",
        "labelEn": "Caravane de dromadaires et d'anes livrant poutres d'ilb et chaux devant la porte fortifiee de Shibam"
      },
      {
        "driveId": "media/sujets/S-80/S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "r2Url": "media/sujets/S-80/S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "code": "03 · Artisans et bâtiss.",
        "fileName": "S80-03-shibam-artisans-batisseurs-uvre-materiau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Shibam : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-80/S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "r2Url": "media/sujets/S-80/S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "code": "04 · ★ Maitre macon",
        "fileName": "S80-04-maitre-macon-mu-allim-marchand-hadrami.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitre macon (mu'allim) et marchand hadrami face aux porteurs d'eau dans une ruelle ombragee de Shibam",
        "labelEn": "Maitre macon (mu'allim) et marchand hadrami face aux porteurs d'eau dans une ruelle ombragee de Shibam"
      },
      {
        "driveId": "media/sujets/S-80/S80-05-shibam-implantation-geographique-relief.jpg",
        "r2Url": "media/sujets/S-80/S80-05-shibam-implantation-geographique-relief.jpg",
        "code": "05 · Implantation géogr.",
        "fileName": "S80-05-shibam-implantation-geographique-relief.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Implantation géographique, relief naturel et environnement d'époque",
        "labelEn": "Shibam : Implantation géographique, relief naturel et environnement d'époque"
      },
      {
        "driveId": "media/sujets/S-80/S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "r2Url": "media/sujets/S-80/S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "code": "06 · Aine, mere enceint.",
        "fileName": "S80-06-vie-familiale-etage-frais-maison-tour.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie familiale a l'etage frais d'une maison-tour de Shibam : aine, mere enceinte, bebe et moucharabieh",
        "labelEn": "Vie familiale a l'etage frais d'une maison-tour de Shibam : aine, mere enceinte, bebe et moucharabieh"
      },
      {
        "driveId": "media/sujets/S-80/S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "r2Url": "media/sujets/S-80/S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S80-07-shibam-vie-materielle-gestes-quotidiens.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-80/S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "r2Url": "media/sujets/S-80/S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "code": "08 · Pain plat",
        "fileName": "S80-08-cuisine-domestique-shibam-xvie-s-pain.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine domestique a Shibam (XVIe s.) : pain plat au four d'argile tannour, dattes et miel de jujubier",
        "labelEn": "Cuisine domestique a Shibam (XVIe s.) : pain plat au four d'argile tannour, dattes et miel de jujubier"
      },
      {
        "driveId": "media/sujets/S-80/S80-09-s-80-scene-vie-materielle-activite.jpg",
        "r2Url": "media/sujets/S-80/S80-09-s-80-scene-vie-materielle-activite.jpg",
        "code": "09 · S-80",
        "fileName": "S80-09-s-80-scene-vie-materielle-activite.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S-80 : Scene de vie materielle et d'activite quotidienne reconstituee a l'epoque",
        "labelEn": "S-80 : Scene de vie materielle et d'activite quotidienne reconstituee a l'epoque"
      },
      {
        "driveId": "media/sujets/S-80/S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "r2Url": "media/sujets/S-80/S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "code": "10 · Vie matérielle, ge.",
        "fileName": "S80-10-shibam-vie-materielle-gestes-quotidiens.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Shibam : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      }
    ],
    "fr": {
      "collection": "Grandes prouesses & Ingénierie",
      "eraBadge": "XVIe siècle",
      "title": "Shibam",
      "location": "Vallée de l'Hadramaout · Yémen",
      "era": "Reconstruction fortifiée · v. 1532",
      "coordsText": "15° 55′ 37″ N, 48° 37′ 36″ E",
      "sampleQuestion": "Gratte-ciel en terre crue ?",
      "centralQuestion": "Comment élever près de cinq cents tours de sept étages en terre crue sans acier en plein désert ?",
      "plateTitle": "La cité verticale de l'Hadramaout · Reconstitution XVIe s.",
      "plateSource": "Archives visuelles PLACE & ERA · Shibam (S-80)",
      "puzzle2dCaption": "Plan fortifié de Shibam sur son tertre rocheux",
      "puzzle3dCaption": "Façades chaulées et tours de briques crues",
      "narrative": "Après la grande crue de 1532, les habitants de Shibam reconstruisent leur cité sur un éperon surélevé au cœur du wadi Hadramaout. Faute de pierre de taille ou de charpentes géantes, ils empilent des briques de limon mêlé de paille séchées au soleil, élevant une forêt serrée de maisons-tours hautes de trente mètres.",
      "atmosphere": "Au lever du jour, les ruelles étroites restent plongées dans une ombre fraîche tandis que les dômes supérieurs brillent d'un enduit blanc à la chaux vive qui repousse les rares averses du désert.",
      "quote": {
        "text": "Une couronne de tours serrées les unes contre les autres, dressée d'un seul bloc au-dessus du lit sec des crues et des palmeraies.",
        "author": "Chroniques caravanières de l'Hadramaout",
        "source": "Tradition architecturale yéménite",
        "year": "XVIe siècle"
      },
      "context": "Les murs diminuent d'épaisseur d'étage en étage pour alléger la charge : rez-de-chaussée aveugle pour le grain, salons ventilés par moucharabiehs au sommet et entretien régulier au lait de chaux.",
      "quiz": [
        {
          "q": "Quel matériau principal compose les tours de sept étages de Shibam ?",
          "options": [
            "Le granit taillé",
            "La brique de terre crue mêlée de paille",
            "Le bois de cèdre"
          ],
          "answer": 1,
          "explanation": "Le limon alluvial mêlé de paille séché au soleil offre une isolation thermique remarquable."
        },
        {
          "q": "Pourquoi le sommet des maisons-tours est-il blanchi à la chaux ?",
          "options": [
            "Pour réfléchir la lune",
            "Pour protéger la terre crue contre l'érosion des pluies",
            "Pour distinguer les clans"
          ],
          "answer": 1,
          "explanation": "L'enduit de chaux imperméabilise les toitures et corniches exposées aux pluies saisonnières."
        },
        {
          "q": "Comment la structure allège-t-elle son poids en montant ?",
          "options": [
            "Les murs s'affinent progressivement vers le haut",
            "Les étages hauts sont en toile",
            "Par des câbles métalliques"
          ],
          "answer": 0,
          "explanation": "La réduction progressive de l'épaisseur des murs abaisse le centre de gravité de chaque tour."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Mélange de limon et de ________ séché au soleil.",
          "Indice 2 : Enduit supérieur blanc à la ________ contre la pluie.",
          "Indice 3 : Hauteur atteignant jusqu'à ____ étages sans acier."
        ],
        "geoPrompt": "Situe la péninsule Arabique et le Yémen sur le globe. Quel océan borde la côte au sud de l'Hadramaout ?",
        "prompts": [
          "Pourquoi les ruelles étroites entre de hautes tours gardent-elles la fraîcheur en plein désert ?",
          "À quoi servaient les étages inférieurs sans fenêtres dans une ville caravanière ?",
          "Compare la durée de vie d'un bâtiment entretenu en terre crue avec celle du béton moderne."
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Salma Samar Damluji — The Valley of Mud Brick Architecture: Shibam & Tarim",
          "note": "Pack Explorateur #06 « Bâtir avec la Terre » : Coupe thermique tour 7 étages + Sticker Porte sculptée Hadramaout",
          "url": "https://whc.unesco.org/en/list/192/"
        },
        {
          "type": "Architecture vernaculaire",
          "title": "Bâtir avec la terre dans l'Hadramaout",
          "note": "Coupes thermiques et maçonnerie solaire."
        },
        {
          "type": "Maquette & Expérience",
          "title": "Kit de construction briques miniatures en terre cuite (Teifoc — vraie maçonnerie soluble à l'eau pour enfants)",
          "note": "Atlas des cités extraordinaires et routes de l'encens",
          "url": "https://whc.unesco.org/en/list/192/"
        }
      ]
    },
    "en": {
      "collection": "Engineering Feats",
      "eraBadge": "16th Century",
      "title": "Shibam",
      "location": "Wadi Hadramawt · Yemen",
      "era": "Fortified Reconstruction · c. 1532",
      "coordsText": "15° 55′ 37″ N, 48° 37′ 36″ E",
      "sampleQuestion": "Mud-brick skyscrapers?",
      "centralQuestion": "How did builders raise nearly five hundred seven-story mud-brick towers in the desert without steel?",
      "plateTitle": "Vertical Mud-Brick City of Hadramawt · 16th C.",
      "plateSource": "PLACE & ERA Visual Archives · Shibam (S-80)",
      "puzzle2dCaption": "Fortified layout of Shibam above the wadi",
      "puzzle3dCaption": "Lime-washed roofs and sun-dried brick towers",
      "narrative": "Following a devastating flood in 1532, residents of Shibam rebuilt their walled town atop a rocky spur in Wadi Hadramawt. Using sun-dried alluvial mud bricks mixed with straw, master masons raised a dense skyline of thirty-meter tower houses.",
      "atmosphere": "At dawn, narrow canyon-like alleys stay cool in deep shade while the upper parapets gleam with white lime plaster designed to shed sudden desert downpours.",
      "quote": {
        "text": "A tight crown of earthen towers rising sheer above the dry floodbed and date-palm groves.",
        "author": "Hadramawt Caravan Chronicles",
        "source": "Yemeni Architectural Tradition",
        "year": "16th Century"
      },
      "context": "Walls taper inward from thick windowless grain cellars at ground level to airy carved-wood reception rooms near the roof, regularly recoated with waterproof lime.",
      "quiz": [
        {
          "q": "What primary material forms Shibam's seven-story towers?",
          "options": [
            "Cut granite",
            "Sun-dried mud brick mixed with straw",
            "Cedar timber"
          ],
          "answer": 1,
          "explanation": "Sun-baked earth and straw bricks provide strength and natural desert insulation."
        },
        {
          "q": "Why are the upper roofs coated in white lime plaster?",
          "options": [
            "To reflect moonlight",
            "To shield mud brick from rain erosion",
            "To mark family districts"
          ],
          "answer": 1,
          "explanation": "Waterproof lime plaster protects vulnerable roof edges from rare torrential rains."
        },
        {
          "q": "How do the towers stay stable at heights of 30 meters?",
          "options": [
            "Walls taper thinner toward the top",
            "Iron cables anchor them",
            "Upper floors use canvas"
          ],
          "answer": 0,
          "explanation": "Tapering wall thickness lowers the center of gravity and reduces load on lower courses."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Sun-dried bricks made of river mud and ________.",
          "Clue 2: Waterproof white ________ plaster on roofs.",
          "Clue 3: Towers rising up to ____ stories without steel."
        ],
        "geoPrompt": "Locate Yemen on the Arabian Peninsula. Which body of water lies south of Hadramawt?",
        "prompts": [
          "How do tall, closely spaced towers keep streets cool in desert heat?",
          "Why were ground floors built without large windows?",
          "What maintenance keeps earthen architecture standing for five centuries?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Salma Samar Damluji — The Valley of Mud Brick Architecture: Shibam & Tarim",
          "note": "Pack Explorateur #06 « Bâtir avec la Terre » : Coupe thermique tour 7 étages + Sticker Porte sculptée Hadramaout",
          "url": "https://whc.unesco.org/en/list/192/"
        },
        {
          "type": "Vernacular Engineering",
          "title": "Mud-Brick Towers of Hadramawt",
          "note": "Thermal design and desert masonry."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "Kit de construction briques miniatures en terre cuite (Teifoc — vraie maçonnerie soluble à l'eau pour enfants)",
          "note": "Atlas des cités extraordinaires et routes de l'encens",
          "url": "https://whc.unesco.org/en/list/192/"
        }
      ]
    }
  },
  {
    "id": "red-bay",
    "subjectCode": "PE-RB-001",
    "code": "N°8",
    "lat": 51.7319,
    "lon": -56.4256,
    "unesco": "UNESCO 1412",
    "themeKey": "resources",
    "eraKey": "renaissance",
    "baseHearts": 58,
    "keywords": "red bay labrador baleine basque baril huile eclairage europe tonnellerie galion detroit belle isle",
    "shots": [
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "code": "01 · Armateur basque",
        "fileName": "PERB001-01-armateur-basque-ecrivain-bord-comptant-b.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Armateur basque et écrivain de bord comptant les barriques d'huile face aux charpentiers et dépeceurs",
        "labelEn": "Armateur basque et écrivain de bord comptant les barriques d'huile face aux charpentiers et dépeceurs"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "code": "02 · Maîtres tonneliers.",
        "fileName": "PERB001-02-maitres-tonneliers-basques-jeunes-appren.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maîtres tonneliers basques et jeunes apprentis assemblant les barriques de chêne (barrikak) à Red Bay",
        "labelEn": "Maîtres tonneliers basques et jeunes apprentis assemblant les barriques de chêne (barrikak) à Red Bay"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "code": "03 · Acheminement des m.",
        "fileName": "PERB001-03-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Red Bay · La lumière en baril",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Red Bay · La lumière en baril"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "code": "04 · Artisans et bâtiss.",
        "fileName": "PERB001-04-artisans-batisseurs-uvre-red-bay-lumiere.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur Red Bay · La lumière en baril selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur Red Bay · La lumière en baril selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "code": "05 · Chauffe des chaudr.",
        "fileName": "PERB001-05-fours-fonte-basques-saddle-island-chauff.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fours de fonte basques sur Saddle Island : chauffe des chaudrons de cuivre sous abri de tuiles rouges (v. 1565)",
        "labelEn": "Fours de fonte basques sur Saddle Island : chauffe des chaudrons de cuivre sous abri de tuiles rouges (v. 1565)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "code": "06 · ★ Chaloupes balein.",
        "fileName": "PERB001-06-chaloupes-baleinieres-basques-txalupak-r.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chaloupes baleinières basques (txalupak) et roulage des barriques vers le galion dans la baie",
        "labelEn": "Chaloupes baleinières basques (txalupak) et roulage des barriques vers le galion dans la baie"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "code": "07 · Red Bay ·",
        "fileName": "PERB001-07-hauteur-yeux-habitant-decouvrant-red-bay.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Red Bay · La lumière en baril en pleine vie (Red Bay, Labrador, détroit de Belle-Isle, XVIe siècle)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Red Bay · La lumière en baril en pleine vie (Red Bay, Labrador, détroit de Belle-Isle, XVIe siècle)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "code": "08 · Aîné, mère enceint.",
        "fileName": "PERB001-08-generations-reunies-red-bay-lumiere-bari.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Red Bay · La lumière en baril : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Red Bay · La lumière en baril : aîné, mère enceinte, bébé emmailloté et enfants"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "code": "09 · PE-RB-001-Red-Bay.",
        "fileName": "PERB001-09-pe-rb-001-red-bay-tonnellerie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "PE-RB-001-Red-Bay-Tonnellerie-XVIe",
        "labelEn": "PE-RB-001-Red-Bay-Tonnellerie-XVIe"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "code": "10 · Vieux calfat basque",
        "fileName": "PERB001-10-transmission-entre-generations-red-bay-v.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Transmission entre générations à Red Bay : vieux calfat basque formant les jeunes mousses (mutilak)",
        "labelEn": "Transmission entre générations à Red Bay : vieux calfat basque formant les jeunes mousses (mutilak)"
      },
      {
        "driveId": "media/sujets/PE-RB-001/PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "r2Url": "media/sujets/PE-RB-001/PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "code": "11 · Reconstitution doc.",
        "fileName": "PERB001-11-red-bay-lumiere-baril-reconstitution-doc.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Red Bay · La lumière en baril : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Red Bay · La lumière en baril : Reconstitution documentaire fidèle aux sources archéologiques"
      }
    ],
    "fr": {
      "collection": "Ressources & Routes du monde",
      "eraBadge": "XVIe siècle",
      "title": "Red Bay · La lumière en baril",
      "location": "Détroit de Belle-Isle, Labrador · Canada",
      "era": "Saisons baleinières basques · v. 1550–1600",
      "coordsText": "51° 43′ 55″ N, 56° 25′ 32″ O",
      "sampleQuestion": "L'huile qui éclairait l'Europe ?",
      "centralQuestion": "Comment un havre glacé du Labrador est-il devenu au XVIe siècle le premier centre énergétique éclairant les villes d'Europe ?",
      "plateTitle": "Fours de fonte et barriques de Saddle Island",
      "plateSource": "Archives visuelles PLACE & ERA · Red Bay (PE-RB-001)",
      "puzzle2dCaption": "Détroit de Belle-Isle et mouillage de Saddle Island",
      "puzzle3dCaption": "Atelier de tonnellerie et chaloupes basques",
      "narrative": "Chaque été dès 1550, une quinzaine de galions basques traversent l'Atlantique Nord pour jeter l'ancre dans le havre abrité de Red Bay. Sur l'île Saddle, près de mille marins, charpentiers et tonneliers transforment la graisse de baleine en une huile limpide expédiée par dizaines de milliers de barriques vers l'Europe.",
      "atmosphere": "Sous les toits de tuiles rouges importées du Pays basque, les chaudrons de cuivre fument jour et nuit au bord de l'eau glacée pendant que les tonneliers ajustent les douelles de chêne.",
      "quote": {
        "text": "Un navire comme le San Juan pouvait rapporter près de mille barriques d'huile claire destinée aux lampes et aux ateliers d'Europe.",
        "author": "Archives maritimes et fouilles de Parcs Canada",
        "source": "Épave du galion San Juan (1565)",
        "year": "Red Bay, 1565"
      },
      "context": "Plus brillante et moins fumeuse que le suif, l'huile de baleine du Labrador alimentait l'éclairage urbain, le savon et le traitement des draps en Europe de la Renaissance.",
      "quiz": [
        {
          "q": "À quoi servait principalement l'huile produite à Red Bay au XVIe siècle ?",
          "options": [
            "À éclairer les lampes d'Europe et traiter la laine",
            "À propulser des moteurs",
            "À peindre les navires"
          ],
          "answer": 0,
          "explanation": "L'huile de baleine était le combustible d'éclairage le plus recherché d'Europe."
        },
        {
          "q": "Quel indice archéologique couvre encore le rivage de Saddle Island ?",
          "options": [
            "Des tuiles rouges basques en terre cuite",
            "Des colonnes de marbre",
            "Des rails de fer"
          ],
          "answer": 0,
          "explanation": "Les baleiniers apportaient des tuiles rouges du Pays basque pour couvrir leurs fours et ateliers."
        },
        {
          "q": "Quelle épave célèbre de 1565 a été fouillée sous l'eau glacée de Red Bay ?",
          "options": [
            "Le galion basque San Juan",
            "La Santa María",
            "Le Vasa"
          ],
          "answer": 0,
          "explanation": "Coulé par une tempête en 1565, le San Juan a livré la charpente navale la mieux conservée du XVIe siècle."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Les chaudrons de ________ où fondait la graisse.",
          "Indice 2 : Les barriques assemblées par les ____________ basques.",
          "Indice 3 : Les tuiles ________ venues du Pays basque."
        ],
        "geoPrompt": "Repère le détroit de Belle-Isle entre Terre-Neuve et le Labrador. Quel océan les galions traversaient-ils jusqu'à l'Espagne et la France ?",
        "prompts": [
          "Pourquoi l'eau froide de Red Bay a-t-elle si bien conservé le bois du galion San Juan depuis 1565 ?",
          "Quels métiers devaient coopérer sur l'île pendant les quelques mois sans glace ?",
          "Quelle ressource remplace l'huile d'éclairage dans nos maisons aujourd'hui ?"
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Robert Grenier & James A. Tuck — Red Bay, Labrador: World Whaling Capital A.D. 1550–1600",
          "note": "Pack Explorateur #07 « Atlantique & Acadie » : Carte détroit de Belle-Isle + Sticker Galion Basque + Expérience densité huile/eau",
          "url": "https://whc.unesco.org/en/list/1412/"
        },
        {
          "type": "Archéologie sous-marine",
          "title": "Red Bay et l'épave du San Juan (1565)",
          "note": "Découvertes subaquatiques au Labrador."
        },
        {
          "type": "Maquette & Expérience",
          "title": "Maquette navire galion en bois découpé laser (ROKR / Occre débutant)",
          "note": "Atlas historique du Canada / Parcs Canada — L'aventure basque en Amérique",
          "url": "https://whc.unesco.org/en/list/1412/"
        }
      ]
    },
    "en": {
      "collection": "Resources & World Routes",
      "eraBadge": "16th Century",
      "title": "Red Bay · Light in a Barrel",
      "location": "Strait of Belle Isle, Labrador · Canada",
      "era": "Basque Whaling Seasons · c. 1550–1600",
      "coordsText": "51° 43′ 55″ N, 56° 25′ 32″ W",
      "sampleQuestion": "Oil that lit Renaissance Europe?",
      "centralQuestion": "How did an icy harbor in Labrador become a 16th-century energy hub lighting towns across Europe?",
      "plateTitle": "Basque Tryworks & Barrels on Saddle Island",
      "plateSource": "PLACE & ERA Visual Archives · Red Bay (PE-RB-001)",
      "puzzle2dCaption": "Strait of Belle Isle and Saddle Island anchorage",
      "puzzle3dCaption": "16th-century Basque cooperage and whaleboats",
      "narrative": "Every summer from the 1550s onward, Basque galleons crossed the North Atlantic to anchor in sheltered Red Bay. Nearly a thousand mariners, coopers, and shipwrights rendered whale blubber into prized lamp oil shipped back to Europe in oak casks.",
      "atmosphere": "Beneath roofs of red terracotta tiles carried as ballast from the Basque Country, copper cauldrons simmered day and night beside icy subarctic waters.",
      "quote": {
        "text": "A single galleon like the San Juan carried nearly a thousand barrels of clear lamp oil bound for European ports.",
        "author": "Parks Canada Underwater Archaeology",
        "source": "Wreck of the San Juan (1565)",
        "year": "Red Bay, 1565"
      },
      "context": "Burning brighter and cleaner than tallow candles, Labrador whale oil illuminated Renaissance workshops, churches, and ports while supplying soap and textile mills.",
      "quiz": [
        {
          "q": "What was Red Bay's whale oil primarily used for in 16th-century Europe?",
          "options": [
            "Lamp lighting, soap, and textile processing",
            "Steam engines",
            "Road paving"
          ],
          "answer": 0,
          "explanation": "Whale oil was Europe's premier clean-burning lamp fuel and industrial lubricant."
        },
        {
          "q": "What unmistakable European artifact still carpets Saddle Island's shore?",
          "options": [
            "Red Basque terracotta roof tiles",
            "Marble statues",
            "Bronze coins"
          ],
          "answer": 0,
          "explanation": "Basque crews brought red clay tiles to roof their shoreline ovens and workshops."
        },
        {
          "q": "Which 1565 Basque galleon was preserved beneath Red Bay's cold waters?",
          "options": [
            "The San Juan",
            "The Mary Rose",
            "The Endurance"
          ],
          "answer": 0,
          "explanation": "Sunk in an autumn gale in 1565, the San Juan preserved 16th-century shipbuilding in extraordinary detail."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Copper __________ used to render oil along the shore.",
          "Clue 2: Oak barrels assembled on site by Basque __________.",
          "Clue 3: Red clay ________ brought across the Atlantic."
        ],
        "geoPrompt": "Locate the Strait of Belle Isle between Labrador and Newfoundland. Which European coast did the Basque fleets sail from?",
        "prompts": [
          "Why did Red Bay's near-freezing water preserve the 1565 San Juan shipwreck so well?",
          "What skilled trades were needed to run a seasonal port far from Europe?",
          "How did energy trade shape early transatlantic voyages?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Robert Grenier & James A. Tuck — Red Bay, Labrador: World Whaling Capital A.D. 1550–1600",
          "note": "Pack Explorateur #07 « Atlantique & Acadie » : Carte détroit de Belle-Isle + Sticker Galion Basque + Expérience densité huile/eau",
          "url": "https://whc.unesco.org/en/list/1412/"
        },
        {
          "type": "Maritime Archaeology",
          "title": "Red Bay & the 1565 San Juan Galleon",
          "note": "Basque whaling heritage in Labrador."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "Maquette navire galion en bois découpé laser (ROKR / Occre débutant)",
          "note": "Atlas historique du Canada / Parcs Canada — L'aventure basque en Amérique",
          "url": "https://whc.unesco.org/en/list/1412/"
        }
      ]
    }
  },
  {
    "id": "grand-pre",
    "subjectCode": "S-82",
    "code": "N°9",
    "lat": 45.1094,
    "lon": -64.3103,
    "unesco": "UNESCO 1404",
    "themeKey": "prowess",
    "eraKey": "renaissance",
    "baseHearts": 69,
    "keywords": "grand pre acadie aboiteau digue maree baie fundy clapet terres agricoles sel eau douce nouvelle ecosse",
    "shots": [
      {
        "driveId": "media/sujets/S-82/S82-01-acheminement-materiaux-moyens-transport.jpg",
        "r2Url": "media/sujets/S-82/S82-01-acheminement-materiaux-moyens-transport.jpg",
        "code": "01 · Acheminement des m.",
        "fileName": "S82-01-acheminement-materiaux-moyens-transport.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement des matériaux et moyens de transport d'époque autour de Les aboiteaux acadiens de Grand-Pré",
        "labelEn": "Acheminement des matériaux et moyens de transport d'époque autour de Les aboiteaux acadiens de Grand-Pré"
      },
      {
        "driveId": "media/sujets/S-82/S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "r2Url": "media/sujets/S-82/S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "code": "02 · Artisans et bâtiss.",
        "fileName": "S82-02-artisans-batisseurs-uvre-aboiteaux-acadi.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans et bâtisseurs à l'œuvre sur les aboiteaux acadiens de Grand-Pré selon les techniques d'époque",
        "labelEn": "Artisans et bâtisseurs à l'œuvre sur les aboiteaux acadiens de Grand-Pré selon les techniques d'époque"
      },
      {
        "driveId": "media/sujets/S-82/S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "r2Url": "media/sujets/S-82/S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "code": "03 · Découpe des mottes",
        "fileName": "S82-03-decoupe-mottes-spartine-pelle-ferree-abo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Découpe des mottes de spartine à la pelle ferrée d'aboiteau dans le marais de Grand-Pré (XVIIe s.)",
        "labelEn": "Découpe des mottes de spartine à la pelle ferrée d'aboiteau dans le marais de Grand-Pré (XVIIe s.)"
      },
      {
        "driveId": "media/sujets/S-82/S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "r2Url": "media/sujets/S-82/S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "code": "04 · ★ Aboiteaux acadie.",
        "fileName": "S82-04-hauteur-yeux-habitant-decouvrant-aboitea.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "À hauteur d'yeux d'un habitant découvrant Les aboiteaux acadiens de Grand-Pré en pleine vie (Bassin des Mines, Acadie (Nouvelle-Écosse), XVIIe–XVIIIe siècles)",
        "labelEn": "À hauteur d'yeux d'un habitant découvrant Les aboiteaux acadiens de Grand-Pré en pleine vie (Bassin des Mines, Acadie (Nouvelle-Écosse), XVIIe–XVIIIe siècles)"
      },
      {
        "driveId": "media/sujets/S-82/S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "r2Url": "media/sujets/S-82/S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "code": "05 · Reconstitution doc.",
        "fileName": "S82-05-aboiteaux-acadiens-grand-pre-reconstitut.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les aboiteaux acadiens de Grand-Pré : Reconstitution documentaire fidèle aux sources archéologiques",
        "labelEn": "Les aboiteaux acadiens de Grand-Pré : Reconstitution documentaire fidèle aux sources archéologiques"
      },
      {
        "driveId": "media/sujets/S-82/S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "r2Url": "media/sujets/S-82/S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "code": "06 · Aîné, mère enceint.",
        "fileName": "S82-06-generations-reunies-aboiteaux-acadiens-g.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Générations réunies à Les aboiteaux acadiens de Grand-Pré : aîné, mère enceinte, bébé emmailloté et enfants",
        "labelEn": "Générations réunies à Les aboiteaux acadiens de Grand-Pré : aîné, mère enceinte, bébé emmailloté et enfants"
      },
      {
        "driveId": "media/sujets/S-82/S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "r2Url": "media/sujets/S-82/S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "code": "07 · Édification",
        "fileName": "S82-07-edification-levee-mottes-tourbe-armees-b.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Édification de la levée en mottes de tourbe armées de branches d'épinette à Grand-Pré",
        "labelEn": "Édification de la levée en mottes de tourbe armées de branches d'épinette à Grand-Pré"
      },
      {
        "driveId": "media/sujets/S-82/S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "r2Url": "media/sujets/S-82/S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "code": "08 · Assemblage",
        "fileName": "S82-08-assemblage-dalle-bois-equarri-son-clapet.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblage de la dalle en bois équarri et de son clapet battant au fond de la tranchée",
        "labelEn": "Assemblage de la dalle en bois équarri et de son clapet battant au fond de la tranchée"
      },
      {
        "driveId": "media/sujets/S-82/S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "r2Url": "media/sujets/S-82/S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "code": "09 · Écoulement de l'eau",
        "fileName": "S82-09-ecoulement-eau-douce-clapet-aboiteau-ouv.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Écoulement de l'eau douce par le clapet d'aboiteau ouvert à marée basse dans le Bassin des Mines",
        "labelEn": "Écoulement de l'eau douce par le clapet d'aboiteau ouvert à marée basse dans le Bassin des Mines"
      },
      {
        "driveId": "media/sujets/S-82/S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "r2Url": "media/sujets/S-82/S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "code": "10 · Moisson du blé",
        "fileName": "S82-10-moisson-ble-dessales-grand-pre-proteges.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Moisson du blé sur les prés dessalés de Grand-Pré protégés par la digue d'aboiteau (XVIIIe s.)",
        "labelEn": "Moisson du blé sur les prés dessalés de Grand-Pré protégés par la digue d'aboiteau (XVIIIe s.)"
      }
    ],
    "fr": {
      "collection": "Grandes prouesses & Ingénierie",
      "eraBadge": "XVIIe siècle",
      "title": "Les aboiteaux acadiens de Grand-Pré",
      "location": "Bassin des Mines, Acadie · Nouvelle-Écosse",
      "era": "Génie hydraulique acadien · v. 1680–1750",
      "coordsText": "45° 06′ 34″ N, 64° 18′ 37″ O",
      "sampleQuestion": "Cultiver sous les plus hautes marées ?",
      "centralQuestion": "Comment les Acadiens ont-ils transformé les prés salés balayés par les marées géantes de la baie de Fundy en terres parmi les plus fertiles d'Amérique ?",
      "plateTitle": "Levées de spartine et clapet automatique d'aboiteau",
      "plateSource": "Archives visuelles PLACE & ERA · Grand-Pré (S-82)",
      "puzzle2dCaption": "Bassin des Mines et réseau des digues de Grand-Pré",
      "puzzle3dCaption": "Pose d'un coffre en bois à clapet sous la levée",
      "narrative": "Autour de 1680 sur les rives du bassin des Mines, les familles acadiennes choisissent de ne pas défricher la forêt rocheuse mais d'apprivoiser les marais salés. Armés de bêches ferrées à lame étroite, ils découpent des mottes d'argile entrelacées de racines de spartine pour ériger des kilomètres de digues souples.",
      "atmosphere": "À marée basse, l'eau douce des pluies pousse le clapet de bois vers la mer et dessale lentement la terre ; dès que la marée géante remonte, la pression de l'océan referme d'elle-même la porte sans qu'aucune main humaine n'intervienne.",
      "quote": {
        "text": "Ils ferment le passage aux marées par de fortes chaussées de gazon où loge un conduit muni d'un clapet qui laisse sortir l'eau douce et repousse la mer.",
        "author": "Sieur de Dièreville",
        "source": "Relation du voyage du Port Royal de l'Acadie",
        "year": "1708"
      },
      "context": "Après deux à trois ans de rinçage naturel par la pluie et la fonte des neiges, l'alluvion marine dessalée offrait des récoltes abondantes de blé, de pois et de foin sans épuiser le sol.",
      "quiz": [
        {
          "q": "Quel est le rôle du clapet en bois caché dans le coffre de l'aboiteau ?",
          "options": [
            "Laisser sortir l'eau douce à marée basse et bloquer l'eau salée à marée haute",
            "Produire de l'électricité",
            "Capturer le saumon"
          ],
          "answer": 0,
          "explanation": "C'est une valve hydraulique automatique actionnée par la seule différence de pression de l'eau."
        },
        {
          "q": "Qu'est-ce qui rendait les mottes de terre des digues si résistantes aux vagues ?",
          "options": [
            "Le ciment romain",
            "Le réseau dense des racines d'herbe de marais (spartine)",
            "Des plaques de fer"
          ],
          "answer": 1,
          "explanation": "Les racines entrelacées de la spartine armaient naturellement l'argile marine."
        },
        {
          "q": "Combien de temps fallait-il à la pluie pour dessaler un nouveau pré endigué ?",
          "options": [
            "Deux à trois ans",
            "Une seule journée",
            "Cinquante ans"
          ],
          "answer": 0,
          "explanation": "Deux à trois saisons de pluie et de fonte des neiges suffisaient à laver le sel du sol."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Le conduit de bois muni d'un ________ à sens unique.",
          "Indice 2 : Les mottes d'argile armées de racines de __________.",
          "Indice 3 : Le rinçage naturel du sel par l'eau de ________."
        ],
        "geoPrompt": "Situe la baie de Fundy entre le Nouveau-Brunswick et la Nouvelle-Écosse. Pourquoi ses marées comptent-elles parmi les plus hautes du monde ?",
        "prompts": [
          "Explique avec tes mots comment le clapet s'ouvre et se ferme tout seul deux fois par jour.",
          "Pourquoi était-il plus avantageux d'endiguer le marais en communauté plutôt que de défricher seul ?",
          "Où voit-on encore des traces d'aboiteaux aujourd'hui en Acadie et dans les Maritimes ?"
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Ronnie-Gilles LeBlanc / Sally Ross — Histoire de l'Acadie et du paysage de Grand-Pré",
          "note": "Pack Explorateur #07 « Atlantique & Acadie » : Schéma clapet d'aboiteau + Sticker Étoile & Digue de Grand-Pré + Poster Bassin des Mines",
          "url": "https://whc.unesco.org/en/list/1404/"
        },
        {
          "type": "Patrimoine d'Acadie",
          "title": "Paysage culturel de Grand-Pré (UNESCO)",
          "note": "Génie hydraulique acadien et mémoire du bassin des Mines."
        },
        {
          "type": "Maquette & Expérience",
          "title": "Kit expérience hydraulique & écluses STEM pour enfants (4M / Engino Fluid Dynamics)",
          "note": "L'Acadie racontée aux jeunes / Atlas de la baie de Fundy",
          "url": "https://whc.unesco.org/en/list/1404/"
        }
      ]
    },
    "en": {
      "collection": "Engineering Feats",
      "eraBadge": "17th Century",
      "title": "Acadian Aboiteaux of Grand-Pré",
      "location": "Minas Basin, Acadia · Nova Scotia",
      "era": "Acadian Hydraulic Engineering · c. 1680–1750",
      "coordsText": "45° 06′ 34″ N, 64° 18′ 37″ W",
      "sampleQuestion": "Farming beneath giant tides?",
      "centralQuestion": "How did Acadian settlers turn salt marshes swept by the giant tides of the Bay of Fundy into rich farmland?",
      "plateTitle": "Cordgrass Sod Dykes & One-Way Wooden Valve",
      "plateSource": "PLACE & ERA Visual Archives · Grand-Pré (S-82)",
      "puzzle2dCaption": "Minas Basin and the Grand-Pré dykeland network",
      "puzzle3dCaption": "Installing a hollowed spruce aboiteau sluice",
      "narrative": "Around 1680 along the Minas Basin, Acadian families bypassed rocky upland forests to reclaim tidal marshes. Using narrow iron-shod spades, neighbors cut interlocking sods of clay bound by cordgrass roots to raise miles of resilient earthen dykes.",
      "atmosphere": "At low tide, fresh rainwater pushes open a hinged wooden clapper valve inside a buried log culvert; as the giant Fundy tide surges back, ocean pressure snaps the valve shut automatically.",
      "quote": {
        "text": "They bar the sea with thick sod embankments pierced by a wooden sluice whose hinged clapper lets fresh water out while shutting out the rising tide.",
        "author": "Sieur de Dièreville",
        "source": "Voyage to Port Royal in Acadia",
        "year": "1708"
      },
      "context": "Within two to three years of rainfall and snowmelt flushing salt from the marine silt, the reclaimed polders yielded abundant wheat, peas, and hay.",
      "quiz": [
        {
          "q": "How does the wooden clapper valve inside an aboiteau work?",
          "options": [
            "It opens for outgoing freshwater at low tide and seals against incoming salt water",
            "It pumps seawater inland",
            "It grinds grain"
          ],
          "answer": 0,
          "explanation": "Water pressure alone opens and closes the hinged wooden gate twice every tidal cycle."
        },
        {
          "q": "What natural reinforcement held the earthen dyke sods together?",
          "options": [
            "Dense marsh cordgrass roots",
            "Iron chains",
            "Fired brick"
          ],
          "answer": 0,
          "explanation": "Intertwined Spartina roots bound the marine clay into tough, wave-resistant blocks."
        },
        {
          "q": "How long did rainwater take to wash salt out of newly dyked marshland?",
          "options": [
            "Two to three years",
            "One week",
            "Forty years"
          ],
          "answer": 0,
          "explanation": "Two to three years of rain and snowmelt desalinated the rich alluvial soil."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Buried wooden culvert with a hinged one-way ________.",
          "Clue 2: Clay sods reinforced by marsh ____________ roots.",
          "Clue 3: Natural desalination driven by fresh __________."
        ],
        "geoPrompt": "Find the Bay of Fundy between New Brunswick and Nova Scotia. How does its funnel shape amplify the tides?",
        "prompts": [
          "Sketch or explain how water pressure opens and shuts the valve without electricity.",
          "Why did building and maintaining dykes foster close cooperation among Acadian neighbors?",
          "How do historic dykelands still protect coastal towns today?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Ronnie-Gilles LeBlanc / Sally Ross — Histoire de l'Acadie et du paysage de Grand-Pré",
          "note": "Pack Explorateur #07 « Atlantique & Acadie » : Schéma clapet d'aboiteau + Sticker Étoile & Digue de Grand-Pré + Poster Bassin des Mines",
          "url": "https://whc.unesco.org/en/list/1404/"
        },
        {
          "type": "Acadian Heritage",
          "title": "Landscape of Grand-Pré (UNESCO)",
          "note": "Tidal reclamation and Minas Basin history."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "Kit expérience hydraulique & écluses STEM pour enfants (4M / Engino Fluid Dynamics)",
          "note": "L'Acadie racontée aux jeunes / Atlas de la baie de Fundy",
          "url": "https://whc.unesco.org/en/list/1404/"
        }
      ]
    }
  },
  {
    "id": "grand-zimbabwe",
    "subjectCode": "S-83",
    "code": "N°10",
    "lat": -20.267,
    "lon": 30.933,
    "unesco": "UNESCO 364",
    "themeKey": "civilizations",
    "eraKey": "medieval",
    "baseHearts": 51,
    "keywords": "grand zimbabwe granit pierre seche sans mortier enclos tour conique afrique australe shona or commerce",
    "shots": [
      {
        "driveId": "media/sujets/S-83/S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "r2Url": "media/sujets/S-83/S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "code": "01 · Savoir-faire techn.",
        "fileName": "S83-01-grand-zimbabwe-savoir-faire-technique-ou.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Grand Zimbabwe : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-83/S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "r2Url": "media/sujets/S-83/S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "code": "02 · Maitres macons Sho.",
        "fileName": "S83-02-maitres-macons-shona-elevant-mortier-fri.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitres macons Shona elevant sans mortier la frise en chevrons de la Grande Enceinte de Grand Zimbabwe",
        "labelEn": "Maitres macons Shona elevant sans mortier la frise en chevrons de la Grande Enceinte de Grand Zimbabwe"
      },
      {
        "driveId": "media/sujets/S-83/S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "r2Url": "media/sujets/S-83/S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "code": "03 · Artisans et bâtiss.",
        "fileName": "S83-03-grand-zimbabwe-artisans-batisseurs-uvre.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
        "labelEn": "Grand Zimbabwe : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
      },
      {
        "driveId": "media/sujets/S-83/S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "r2Url": "media/sujets/S-83/S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "code": "04 · Maitres forgerons.",
        "fileName": "S83-04-maitres-forgerons-shona-actionnant-souff.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maitres forgerons Shona actionnant les soufflets en peau de chevre pour forger houes de fer et parures",
        "labelEn": "Maitres forgerons Shona actionnant les soufflets en peau de chevre pour forger houes de fer et parures"
      },
      {
        "driveId": "media/sujets/S-83/S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "r2Url": "media/sujets/S-83/S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "code": "05 · ★ Dignitaires",
        "fileName": "S83-05-dignitaires-cour-royale-tour-conique-por.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dignitaires de la cour royale pres de la Tour Conique et porteurs de granit dans le couloir de pierre",
        "labelEn": "Dignitaires de la cour royale pres de la Tour Conique et porteurs de granit dans le couloir de pierre"
      },
      {
        "driveId": "media/sujets/S-83/S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "r2Url": "media/sujets/S-83/S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "code": "06 · Famille Shona deva.",
        "fileName": "S83-06-famille-shona-devant-maisons-circulaires.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille Shona devant les maisons circulaires en argile dhaka polie au coeur de Grand Zimbabwe (XIVe s.)",
        "labelEn": "Famille Shona devant les maisons circulaires en argile dhaka polie au coeur de Grand Zimbabwe (XIVe s.)"
      },
      {
        "driveId": "media/sujets/S-83/S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "r2Url": "media/sujets/S-83/S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S83-07-grand-zimbabwe-vie-materielle-gestes-quo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand Zimbabwe : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Grand Zimbabwe : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-83/S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "r2Url": "media/sujets/S-83/S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "code": "08 · S83-Grand-Zimbabwe.",
        "fileName": "S83-08-s83-grand-zimbabwe-granit-xive.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S83-Grand-Zimbabwe-Granit-XIVe",
        "labelEn": "S83-Grand-Zimbabwe-Granit-XIVe"
      },
      {
        "driveId": "media/sujets/S-83/S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "r2Url": "media/sujets/S-83/S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "code": "09 · Boeufs Sanga",
        "fileName": "S83-09-boeufs-sanga-porteurs-acheminant-vivres.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boeufs Sanga et porteurs acheminant vivres et blocs de granit vers le complexe de la Colline",
        "labelEn": "Boeufs Sanga et porteurs acheminant vivres et blocs de granit vers le complexe de la Colline"
      },
      {
        "driveId": "media/sujets/S-83/S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "r2Url": "media/sujets/S-83/S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "code": "10 · Bouillie de mil",
        "fileName": "S83-10-cuisine-quotidienne-grand-zimbabwe-xive.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine quotidienne a Grand Zimbabwe (XIVe s.) : bouillie de mil et sorgho en poterie noire et lait caille",
        "labelEn": "Cuisine quotidienne a Grand Zimbabwe (XIVe s.) : bouillie de mil et sorgho en poterie noire et lait caille"
      }
    ],
    "fr": {
      "collection": "Cités & Civilisations anciennes",
      "eraBadge": "XIIe – XVe s.",
      "title": "Grand Zimbabwe",
      "location": "Plateau de Masvingo · Zimbabwe",
      "era": "Apogée du royaume · XIIIe–XVe siècle",
      "coordsText": "20° 16′ 01″ S, 30° 55′ 59″ E",
      "sampleQuestion": "Murailles géantes sans mortier ?",
      "centralQuestion": "Comment les bâtisseurs de Grand Zimbabwe ont-ils élevé d'immenses murailles courbes de onze mètres de haut sans une seule goutte de mortier ?",
      "plateTitle": "Le Grand Enclos et la Tour Conique en granit",
      "plateSource": "Archives visuelles PLACE & ERA · Grand Zimbabwe (S-83)",
      "puzzle2dCaption": "Tracé elliptique du Grand Enclos et couloir étroit",
      "puzzle3dCaption": "Assises régulières de granit et frise en chevrons",
      "narrative": "Entre le XIIe et le XVe siècle sur les hauts plateaux d'Afrique australe, une capitale prospère relie les mines d'or de l'intérieur aux ports swahilis de l'océan Indien. Ses maîtres maçons fendent les dômes naturels de granit par le feu et l'eau froide pour empiler près d'un million de blocs calibrés.",
      "atmosphere": "En longeant l'étroit couloir d'ombre entre deux parois courbes de onze mètres, le regard débouche soudain sur la haute Tour Conique couronnée d'un double motif géométrique en chevrons.",
      "quote": {
        "text": "Au milieu du pays s'élève une forteresse bâtie de pierres d'une grandeur merveilleuse, posées les unes sur les autres sans qu'on y voie aucune chaux.",
        "author": "João de Barros",
        "source": "Décadas da Ásia (d'après les marchands de Sofala)",
        "year": "1552"
      },
      "context": "Sans angle droit rigide, la courbure continue des murs et leur léger fruit vers l'intérieur absorbent les tassements du sol tout en laissant filtrer les pluies tropicales entre les joints secs.",
      "quiz": [
        {
          "q": "Quel liant maintient ensemble les blocs du Grand Enclos ?",
          "options": [
            "Aucun mortier : seul l'ajustement par gravité et le fruit du mur",
            "Du ciment de chaux",
            "Du bitume"
          ],
          "answer": 0,
          "explanation": "La maçonnerie en pierre sèche repose sur le calibrage des blocs et l'inclinaison interne des parois."
        },
        {
          "q": "Comment les carriers obtenaient-ils des dalles régulières dans les collines de granit ?",
          "options": [
            "Par choc thermique (feu puis eau) suivant l'exfoliation naturelle de la roche",
            "À la dynamite",
            "À la scie hydraulique"
          ],
          "answer": 0,
          "explanation": "Le chauffage au feu suivi d'eau détachait des feuillets réguliers sur les dômes granitiques."
        },
        {
          "q": "À quel grand réseau commercial Grand Zimbabwe était-il relié ?",
          "options": [
            "Aux ports de la côte swahilie et de l'océan Indien",
            "À la mer Baltique",
            "Au détroit de Béring"
          ],
          "answer": 0,
          "explanation": "On y a retrouvé perles de verre, céladon chinois et faïences persanes échangés via Kilwa et Sofala."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Maçonnerie de granit posée à sec sans __________.",
          "Indice 2 : Frise décorative supérieure en motif de __________.",
          "Indice 3 : La grande Tour ________ haute de dix mètres."
        ],
        "geoPrompt": "Situe le Zimbabwe en Afrique australe et repère le canal du Mozambique vers l'océan Indien.",
        "prompts": [
          "Pourquoi un mur de pierre sèche résiste-t-il mieux aux fortes pluies qu'un mur plein qui retient l'eau ?",
          "Que révèlent les porcelaines chinoises retrouvées à Grand Zimbabwe sur le commerce médiéval ?",
          "Pourquoi le pays moderne a-t-il choisi le nom « Zimbabwe » (maisons de pierre en shona) ?"
        ]
      },
      "resources": [
        {
          "type": "Patrimoine mondial",
          "title": "Monument national du Grand Zimbabwe (UNESCO)",
          "note": "Architecture shona en pierre sèche et routes de l'océan Indien.",
          "url": "https://whc.unesco.org/fr/list/364/"
        }
      ]
    },
    "en": {
      "collection": "Ancient Cities",
      "eraBadge": "12th – 15th C.",
      "title": "Great Zimbabwe",
      "location": "Masvingo Plateau · Zimbabwe",
      "era": "Kingdom Flourishing · 13th–15th Century",
      "coordsText": "20° 16′ 01″ S, 30° 55′ 59″ E",
      "sampleQuestion": "Giant walls without mortar?",
      "centralQuestion": "How did builders at Great Zimbabwe raise sweeping eleven-meter granite walls without a drop of mortar?",
      "plateTitle": "The Great Enclosure & Conical Tower",
      "plateSource": "PLACE & ERA Visual Archives · Great Zimbabwe (S-83)",
      "puzzle2dCaption": "Curved plan of the Great Enclosure and Parallel Passage",
      "puzzle3dCaption": "Dry-stone granite courses and chevron frieze",
      "narrative": "Between the 12th and 15th centuries on the southern African plateau, a thriving capital linked inland goldfields with Swahili ports along the Indian Ocean. Master masons split exfoliating granite domes with fire and water to stack nearly a million dressed blocks.",
      "atmosphere": "Walking down the cool, narrow Parallel Passage between towering curved walls, visitors emerge before the solid Conical Tower crowned with double chevron stonework.",
      "quote": {
        "text": "In the midst of the plains stands a fortress built of stones of marvelous size, laid one upon another without any mortar.",
        "author": "João de Barros",
        "source": "Décadas da Ásia",
        "year": "1552"
      },
      "context": "Avoiding brittle right-angled corners, battering walls lean gently inward so gravity locks each course while tropical rain drains freely through dry joints.",
      "quiz": [
        {
          "q": "What holds the stone blocks of the Great Enclosure together?",
          "options": [
            "Careful dry-stone fitting and inward wall batter without mortar",
            "Lime cement",
            "Iron clamps"
          ],
          "answer": 0,
          "explanation": "Gravity, block dressing, and inward slope stabilize the walls without mortar."
        },
        {
          "q": "How did quarry workers split regular granite slabs?",
          "options": [
            "Thermal shock using fire and water along natural rock sheets",
            "Explosives",
            "Steam saws"
          ],
          "answer": 0,
          "explanation": "Heating granite domes and dousing them split clean slabs ready for dressing."
        },
        {
          "q": "Which maritime trade network connected with Great Zimbabwe?",
          "options": [
            "Swahili Coast and Indian Ocean ports",
            "North Sea ports",
            "Bering Strait"
          ],
          "answer": 0,
          "explanation": "Chinese celadon, Persian glazed ware, and glass beads attest to Indian Ocean trade."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Granite blocks fitted together without __________.",
          "Clue 2: Upper ornamental pattern carved in __________.",
          "Clue 3: The ten-meter solid __________ Tower."
        ],
        "geoPrompt": "Locate Zimbabwe in southern Africa and trace the route eastward to the Indian Ocean coast.",
        "prompts": [
          "How do dry-stone joints prevent water pressure from toppling tall walls during heavy rains?",
          "What do Chinese porcelain shards found inland tell us about medieval African trade?",
          "What does 'Dzimba dza mabwe' (Zimbabwe) mean in Shona?"
        ]
      },
      "resources": [
        {
          "type": "World Heritage",
          "title": "Great Zimbabwe National Monument (UNESCO)",
          "note": "Dry-stone architecture and Indian Ocean trade.",
          "url": "https://whc.unesco.org/en/list/364/"
        }
      ]
    }
  },
  {
    "id": "zigong",
    "subjectCode": "S-84",
    "code": "N°11",
    "lat": 29.3375,
    "lon": 104.7772,
    "unesco": "Patrimoine Shenhai 1835",
    "themeKey": "prowess",
    "eraKey": "renaissance",
    "baseHearts": 56,
    "keywords": "zigong sichuan chine sel puits forage bambou gaz naturel saumure shenhai treuil",
    "shots": [
      {
        "driveId": "media/sujets/S-84/S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "r2Url": "media/sujets/S-84/S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "code": "01 · Artisans du bambou",
        "fileName": "S84-01-artisans-bambou-zigong-ligaturant-calfan.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artisans du bambou de Zigong ligaturant et calfant un pipeline au mastic d'huile de tung et chaux",
        "labelEn": "Artisans du bambou de Zigong ligaturant et calfant un pipeline au mastic d'huile de tung et chaux"
      },
      {
        "driveId": "media/sujets/S-84/S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "r2Url": "media/sujets/S-84/S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "code": "02 · Grand tambour",
        "fileName": "S84-02-grand-tambour-treuil-tire-buffles-eau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Grand tambour de treuil tire par buffles d'eau et reseau de pipelines en bambou sur chevalets a Zigong",
        "labelEn": "Grand tambour de treuil tire par buffles d'eau et reseau de pipelines en bambou sur chevalets a Zigong"
      },
      {
        "driveId": "media/sujets/S-84/S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "r2Url": "media/sujets/S-84/S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "code": "03 · Bols de riz",
        "fileName": "S84-03-repas-foreurs-sauniers-zigong-v-1840.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas des foreurs et sauniers de Zigong (v. 1840) : bols de riz fumant, legumes saumures, tofu et the en bambou",
        "labelEn": "Repas des foreurs et sauniers de Zigong (v. 1840) : bols de riz fumant, legumes saumures, tofu et the en bambou"
      },
      {
        "driveId": "media/sujets/S-84/S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "r2Url": "media/sujets/S-84/S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "code": "04 · Forgerons de Zigong",
        "fileName": "S84-04-forgerons-zigong-martelant-longs-trepans.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Forgerons de Zigong martelant les longs trepans de forage en fer et griffes de repechage souterrain",
        "labelEn": "Forgerons de Zigong martelant les longs trepans de forage en fer et griffes de repechage souterrain"
      },
      {
        "driveId": "media/sujets/S-84/S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "r2Url": "media/sujets/S-84/S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "code": "05 · Tube de puisage",
        "fileName": "S84-05-tube-puisage-bambou-geant-clapet-cuir.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tube de puisage en bambou geant a clapet de cuir deversant la saumure profonde dans le canal de decantation",
        "labelEn": "Tube de puisage en bambou geant a clapet de cuir deversant la saumure profonde dans le canal de decantation"
      },
      {
        "driveId": "media/sujets/S-84/S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "r2Url": "media/sujets/S-84/S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "code": "06 · ★ Foreurs du Sichu.",
        "fileName": "S84-06-foreurs-sichuan-actionnant-pied-balancie.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Foreurs du Sichuan actionnant au pied le balancier sous le derrick en sapin ligature de Zigong (1835)",
        "labelEn": "Foreurs du Sichuan actionnant au pied le balancier sous le derrick en sapin ligature de Zigong (1835)"
      },
      {
        "driveId": "media/sujets/S-84/S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "r2Url": "media/sujets/S-84/S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "code": "07 · S84-Zigong-Puits-B.",
        "fileName": "S84-07-s84-zigong-puits-bambou-xviiie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S84-Zigong-Puits-Bambou-XVIIIe",
        "labelEn": "S84-Zigong-Puits-Bambou-XVIIIe"
      },
      {
        "driveId": "media/sujets/S-84/S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "r2Url": "media/sujets/S-84/S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "code": "08 · Chargement des pan.",
        "fileName": "S84-08-chargement-paniers-sel-blanc-jonques-boi.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chargement des paniers de sel blanc sur les jonques en bois de la riviere Fuxi au pied des derricks de Zigong",
        "labelEn": "Chargement des paniers de sel blanc sur les jonques en bois de la riviere Fuxi au pied des derricks de Zigong"
      },
      {
        "driveId": "media/sujets/S-84/S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "r2Url": "media/sujets/S-84/S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "code": "09 · Aine, mere",
        "fileName": "S84-09-famille-sauniers-zigong-devant-halle-eva.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Famille de sauniers de Zigong devant la halle d'evaporation chauffee au gaz de bambou : aine, mere et enfants",
        "labelEn": "Famille de sauniers de Zigong devant la halle d'evaporation chauffee au gaz de bambou : aine, mere et enfants"
      },
      {
        "driveId": "media/sujets/S-84/S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "r2Url": "media/sujets/S-84/S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "code": "10 · Marchand de sel",
        "fileName": "S84-10-marchand-sel-sichuan-commis-boulier-insp.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Marchand de sel du Sichuan et commis au boulier inspectant les sauniers et porteurs de paniers a Zigong",
        "labelEn": "Marchand de sel du Sichuan et commis au boulier inspectant les sauniers et porteurs de paniers a Zigong"
      }
    ],
    "fr": {
      "collection": "Grandes prouesses & Ingénierie",
      "eraBadge": "XVIIIe – XIXe s.",
      "title": "Puits de sel et bambou de Zigong",
      "location": "Zigong, Sichuan · Chine",
      "era": "Premier forage à 1 000 m · 1835",
      "coordsText": "29° 20′ 15″ N, 104° 46′ 38″ E",
      "sampleQuestion": "Forer à 1 000 m avec du bambou ?",
      "centralQuestion": "Comment les foreurs du Sichuan ont-ils percé la roche à mille mètres de profondeur en 1835 avec des câbles et des pipelines de bambou ?",
      "plateTitle": "Chevalements Tianche et aqueducs de saumure en bambou",
      "plateSource": "Archives visuelles PLACE & ERA · Zigong (S-84)",
      "puzzle2dCaption": "Bassin salifère de Zigong au cœur du Sichuan",
      "puzzle3dCaption": "Derricks de bois et conduites de bambou étanchées",
      "narrative": "Loin de tout océan dans la cuvette brumeuse du Sichuan, le sel vital gît sous près d'un kilomètre de roche dure. En 1835, le puits Shenhai atteint pour la première fois au monde 1 001 mètres de profondeur grâce au trépan à percussion suspendu à de souples lanières de bambou.",
      "atmosphere": "Des milliers de tiges de bambou évidées et ligaturées à l'huile de tung courent sur des chevalets au-dessus des collines, acheminant la saumure vers des poêles chauffées par le gaz naturel capté dans le même sous-sol.",
      "quote": {
        "text": "Le bambou sert à la fois de câble de battage, de tube de puisage et de conduite sur plusieurs lieues jusqu'aux chaudières ardentes.",
        "author": "Chroniques techniques des salines du Sichuan",
        "source": "Archives du puits Shenhai",
        "year": "Zigong, 1835"
      },
      "context": "Plus résistant à la traction dans l'eau salée que le chanvre et insensible à la rouille, le bambou formait un réseau intégré de forage, de pompage par buffles et de transport de gaz et de saumure.",
      "quiz": [
        {
          "q": "Quel record mondial le puits Shenhai de Zigong a-t-il franchi en 1835 ?",
          "options": [
            "Premier forage humain dépassant 1 000 mètres de profondeur",
            "Plus grand barrage en pierre",
            "Plus long pont suspendu"
          ],
          "answer": 0,
          "explanation": "Le puits Shenhai a atteint 1 001,42 mètres en 1835 par forage à percussion."
        },
        {
          "q": "Quelle énergie chauffait les poêles d'évaporation de la saumure à Zigong ?",
          "options": [
            "Le gaz naturel capté dans les puits et conduit par bambou",
            "Le charbon importé d'Europe",
            "Des miroirs solaires"
          ],
          "answer": 0,
          "explanation": "Les sauniers captaient le gaz naturel souterrain pour faire bouillir la saumure."
        },
        {
          "q": "Comment étanchait-on les joints des pipelines en bambou ?",
          "options": [
            "Avec de l'étoupe de chanvre, de la chaux et de l'huile de tung",
            "Avec du caoutchouc volcanisé",
            "Avec du plomb fondu"
          ],
          "answer": 0,
          "explanation": "Le mastic traditionnel d'huile de tung et de chaux rendait les raccords parfaitement étanches."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Profondeur record de ______ mètres atteinte en 1835.",
          "Indice 2 : Conduites et câbles fabriqués en tiges de ________.",
          "Indice 3 : Cuisson du sel grâce au ____ naturel souterrain."
        ],
        "geoPrompt": "Repère la province du Sichuan à l'intérieur de la Chine. Pourquoi le sel gemme souterrain y était-il indispensable ?",
        "prompts": [
          "Quels avantages le bambou offrait-il face au fer face à l'eau très salée ?",
          "Comment fonctionne le forage par percussion (laisser tomber un trépan des milliers de fois) ?",
          "Pourquoi le sel était-il une ressource vitale avant l'invention du réfrigérateur ?"
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Mark Kurlansky — Salt: A World History (Histoire mondiale du sel, best-seller)",
          "note": "Pack Explorateur #09 « Trésors Souterrains » : Coupe de 1 000 m à l'échelle + Sticker Derrick Tianche + Expérience cristallisation de sel",
          "url": "https://cseg.ca/ancient-chinese-drilling/"
        },
        {
          "type": "Histoire des techniques",
          "title": "Les puits profonds de Zigong (1835)",
          "note": "Forage par percussion et réseaux en bambou."
        },
        {
          "type": "Maquette & Expérience",
          "title": "Kit mécanique treuil, poulies et levage en bois (ROKR / Pathfinders STEM Wooden Crane)",
          "note": "Joseph Needham (abrégé illustré) — Le Génie scientifique de la Chine",
          "url": "https://cseg.ca/ancient-chinese-drilling/"
        }
      ]
    },
    "en": {
      "collection": "Engineering Feats",
      "eraBadge": "18th – 19th C.",
      "title": "Salt Wells & Bamboo Pipelines of Zigong",
      "location": "Zigong, Sichuan · China",
      "era": "First 1,000 m Borehole · 1835",
      "coordsText": "29° 20′ 15″ N, 104° 46′ 38″ E",
      "sampleQuestion": "Drilling 1,000 m with bamboo?",
      "centralQuestion": "How did drillers in inland Sichuan pierce solid rock to a depth of one thousand meters in 1835 using bamboo cables and pipelines?",
      "plateTitle": "Tianche Timber Derricks & Bamboo Brine Conduits",
      "plateSource": "PLACE & ERA Visual Archives · Zigong (S-84)",
      "puzzle2dCaption": "Sichuan Basin and the Zigong brine fields",
      "puzzle3dCaption": "Lashed timber derricks and tung-sealed bamboo pipes",
      "narrative": "Landlocked far from the sea in misty Sichuan, vital salt lay trapped nearly a kilometer underground. In 1835, the Shenhai Well became the first borehole on Earth to pass 1,000 meters using percussion iron bits suspended from flexible bamboo strips.",
      "atmosphere": "Miles of hollowed bamboo trunks sealed with tung oil and lime snake across wooden trestles, carrying brine to evaporating pans heated by natural gas tapped from the same rock strata.",
      "quote": {
        "text": "Bamboo serves alike as percussion cable, bailer tube, and pipeline spanning hills to the roaring salt pans.",
        "author": "Sichuan Saltworks Chronicles",
        "source": "Shenhai Well Archives",
        "year": "Zigong, 1835"
      },
      "context": "Immune to rust in corrosive brine and lighter than iron, split and whole bamboo created a complete drilling, buffalo-hoisting, and gas-and-brine pipeline network.",
      "quiz": [
        {
          "q": "What world milestone did Zigong's Shenhai Well achieve in 1835?",
          "options": [
            "First borehole drilled deeper than 1,000 meters",
            "Longest stone aqueduct",
            "Deepest open quarry"
          ],
          "answer": 0,
          "explanation": "Shenhai Well reached 1,001.42 meters in 1835—still producing brine centuries later."
        },
        {
          "q": "What fuel boiled the giant iron salt pans at Zigong?",
          "options": [
            "Subterranean natural gas piped through bamboo",
            "Peat moss",
            "Whale oil"
          ],
          "answer": 0,
          "explanation": "Workers piped natural gas from underground pockets directly beneath the evaporation pans."
        },
        {
          "q": "How were bamboo pipeline joints sealed against leaks?",
          "options": [
            "Hemp fiber, lime putty, and waterproof tung oil",
            "Rubber gaskets",
            "Lead solder"
          ],
          "answer": 0,
          "explanation": "Tung-oil lime putty cured into a rock-hard, brine-proof seal."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: World-record depth of ______ meters reached in 1835.",
          "Clue 2: Cables and pipelines crafted from ________ stems.",
          "Clue 3: Brine pans heated by underground natural ____."
        ],
        "geoPrompt": "Locate landlocked Sichuan Province in China. Why couldn't residents rely on coastal sea salt?",
        "prompts": [
          "Why did bamboo outperform iron pipes when carrying corrosive salt brine?",
          "How can patient rhythmic percussion crush solid rock hundreds of meters below?",
          "Why was salt essential to every household before refrigeration?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Mark Kurlansky — Salt: A World History (Histoire mondiale du sel, best-seller)",
          "note": "Pack Explorateur #09 « Trésors Souterrains » : Coupe de 1 000 m à l'échelle + Sticker Derrick Tianche + Expérience cristallisation de sel",
          "url": "https://cseg.ca/ancient-chinese-drilling/"
        },
        {
          "type": "History of Technology",
          "title": "Deep Percussion Drilling at Zigong",
          "note": "1,000-meter salt wells and bamboo networks."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "Kit mécanique treuil, poulies et levage en bois (ROKR / Pathfinders STEM Wooden Crane)",
          "note": "Joseph Needham (abrégé illustré) — Le Génie scientifique de la Chine",
          "url": "https://cseg.ca/ancient-chinese-drilling/"
        }
      ]
    }
  },
  {
    "id": "al-jazari",
    "subjectCode": "S-85",
    "code": "N°12",
    "lat": 37.9109,
    "lon": 40.2273,
    "unesco": "Manuscrit d'Amid · 1206",
    "themeKey": "prowess",
    "eraKey": "medieval",
    "baseHearts": 62,
    "keywords": "al jazari horloge elephant automate eau flotteur 1206 diyarbakir mecanique engrenage dragon scribe",
    "shots": [
      {
        "driveId": "media/sujets/S-85/S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "r2Url": "media/sujets/S-85/S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "code": "01 · Al-Jazari tracant",
        "fileName": "S85-01-al-jazari-tracant-calame-pigments-minera.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Al-Jazari tracant au calame et aux pigments mineraux le plan de l'horloge a elephant dans son traite de 1206",
        "labelEn": "Al-Jazari tracant au calame et aux pigments mineraux le plan de l'horloge a elephant dans son traite de 1206"
      },
      {
        "driveId": "media/sujets/S-85/S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "r2Url": "media/sujets/S-85/S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "code": "02 · Al-Jazari et ses",
        "fileName": "S85-02-al-jazari-ses-apprentis-calibrant-bol.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Al-Jazari et ses apprentis calibrant le bol flotteur perce (tarjahar) dans le bassin de l'elephant a Amid (1206)",
        "labelEn": "Al-Jazari et ses apprentis calibrant le bol flotteur perce (tarjahar) dans le bassin de l'elephant a Amid (1206)"
      },
      {
        "driveId": "media/sujets/S-85/S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "r2Url": "media/sujets/S-85/S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "code": "03 · Serpents de laiton,",
        "fileName": "S85-03-etabli-horloger-hydraulique-diyarbakir-1.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Etabli d'horloger hydraulique a Diyarbakir (1206) : serpents de laiton, billes de bronze, poulies et manuscrit",
        "labelEn": "Etabli d'horloger hydraulique a Diyarbakir (1206) : serpents de laiton, billes de bronze, poulies et manuscrit"
      },
      {
        "driveId": "media/sujets/S-85/S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "r2Url": "media/sujets/S-85/S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "code": "04 · Acheminement sur c.",
        "fileName": "S85-04-acheminement-charrette-bras-mules-corps.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Acheminement sur charrette a bras et mules du corps d'elephant en cuivre martele sous les portes d'Amid",
        "labelEn": "Acheminement sur charrette a bras et mules du corps d'elephant en cuivre martele sous les portes d'Amid"
      },
      {
        "driveId": "media/sujets/S-85/S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "r2Url": "media/sujets/S-85/S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "code": "05 · Reglage du sifflet",
        "fileName": "S85-05-reglage-sifflet-pneumatique-hydraulique.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reglage du sifflet pneumatique hydraulique faisant chanter et pivoter le phenix au sommet de l'horloge",
        "labelEn": "Reglage du sifflet pneumatique hydraulique faisant chanter et pivoter le phenix au sommet de l'horloge"
      },
      {
        "driveId": "media/sujets/S-85/S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "r2Url": "media/sujets/S-85/S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "code": "06 · ★ Demonstration de.",
        "fileName": "S85-06-demonstration-horloge-elephant-devant-so.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Demonstration de l'horloge a elephant devant le souverain artuqide a Amid et les artisans chaudronniers (1206)",
        "labelEn": "Demonstration de l'horloge a elephant devant le souverain artuqide a Amid et les artisans chaudronniers (1206)"
      },
      {
        "driveId": "media/sujets/S-85/S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "r2Url": "media/sujets/S-85/S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "code": "07 · Remparts monumenta.",
        "fileName": "S85-07-remparts-monumentaux-basalte-noir-amid-d.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Les remparts monumentaux en basalte noir d'Amid dominant la vallee du Tigre au debut du XIIIe siecle",
        "labelEn": "Les remparts monumentaux en basalte noir d'Amid dominant la vallee du Tigre au debut du XIIIe siecle"
      },
      {
        "driveId": "media/sujets/S-85/S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "r2Url": "media/sujets/S-85/S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "code": "08 · S85-Al-Jazari-Horl.",
        "fileName": "S85-08-s85-al-jazari-horloge-elephant-1206.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S85-Al-Jazari-Horloge-Elephant-1206",
        "labelEn": "S85-Al-Jazari-Horloge-Elephant-1206"
      },
      {
        "driveId": "media/sujets/S-85/S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "r2Url": "media/sujets/S-85/S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "code": "09 · Aine, mere enceinte",
        "fileName": "S85-09-vie-quotidienne-quartier-dinandiers-basa.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vie quotidienne dans le quartier des dinandiers de basalte noir d'Amid (1206) : aine, mere enceinte et enfants",
        "labelEn": "Vie quotidienne dans le quartier des dinandiers de basalte noir d'Amid (1206) : aine, mere enceinte et enfants"
      },
      {
        "driveId": "media/sujets/S-85/S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "r2Url": "media/sujets/S-85/S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "code": "10 · Repas d'atelier",
        "fileName": "S85-10-repas-atelier-amid-1206-pain-plat.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Repas d'atelier a Amid (1206) : pain plat au sesame, ragout de lentilles, grenades, pistaches et aiguiere de cuivre",
        "labelEn": "Repas d'atelier a Amid (1206) : pain plat au sesame, ragout de lentilles, grenades, pistaches et aiguiere de cuivre"
      }
    ],
    "fr": {
      "collection": "Grandes prouesses & Ingénierie",
      "eraBadge": "Moyen Âge · 1206",
      "title": "L’horloge à éléphant d’Al-Jazari",
      "location": "Diyarbakır (ancienne Amid) · Anatolie",
      "era": "Traité des procédés mécaniques · 1206",
      "coordsText": "37° 54′ 39″ N, 40° 13′ 38″ E",
      "sampleQuestion": "Un automate hydraulique en 1206 ?",
      "centralQuestion": "Comment un bol percé caché dans le ventre d'un éléphant de laiton mesurait-il chaque demi-heure avec une précision théâtrale en 1206 ?",
      "plateTitle": "L'Automate aux quatre civilisations · Amid, 1206",
      "plateSource": "Archives visuelles PLACE & ERA · Al-Jazari (S-85)",
      "puzzle2dCaption": "Haute-Mésopotamie et cité fortifiée d'Amid",
      "puzzle3dCaption": "Mécanisme du bol flotteur, dragons et scribe",
      "narrative": "En 1206 au palais artukide d'Amid, l'ingénieur Ismail al-Jazari achève son grand traité illustré de cinquante machines. Son chef-d'œuvre réunit l'éléphant indien, les dragons chinois, le phénix égyptien et le tapis persan autour d'un secret caché : un bol de cuivre percé qui met exactement trente minutes à couler.",
      "atmosphere": "Tandis que le bol s'enfonce lentement dans le réservoir dissimulé, le scribe tourne sur lui-même pour pointer les minutes ; à la trentième minute, une bille de bronze tombe dans la gueule du dragon qui bascule et remet le bol à flot dans un coup de cymbale.",
      "quote": {
        "text": "Je n'ai décrit aucun appareil sans l'avoir d'abord construit de mes mains et éprouvé par l'expérience.",
        "author": "Ismail al-Jazari",
        "source": "Livre de la connaissance des procédés mécaniques",
        "year": "Amid, 1206"
      },
      "context": "Ce cycle à rétroaction mécanique (le dragon qui bascule sous le poids de la bille relève lui-même le flotteur vide) préfigure de plusieurs siècles l'automatique et la robotique programmée.",
      "quiz": [
        {
          "q": "Quel organe caché mesure exactement les trente minutes dans l'horloge ?",
          "options": [
            "Un bol de cuivre percé d'un orifice calibré (tarjahar) qui coule lentement",
            "Un ressort d'acier",
            "Un sablier de verre"
          ],
          "answer": 0,
          "explanation": "Le bol tarjahar met exactement 30 minutes à se remplir et couler au fond du réservoir caché."
        },
        {
          "q": "Comment le bol vide remonte-t-il à la surface toutes les demi-heures ?",
          "options": [
            "La bille de bronze fait basculer le dragon dont la chaîne relève le bol",
            "Un serviteur l'ouvre à la main",
            "L'eau bout"
          ],
          "answer": 0,
          "explanation": "Le poids de la bille entraîne le dragon vers le bas, tirant la chaîne qui vide et relève le flotteur."
        },
        {
          "q": "Pourquoi Al-Jazari a-t-il réuni éléphant, dragons et phénix sur une même machine ?",
          "options": [
            "Pour rendre hommage aux savoirs de l'Inde, de la Chine, de l'Égypte et du monde islamique",
            "Par pur hasard",
            "Pour effrayer les chevaux"
          ],
          "answer": 0,
          "explanation": "Chaque élément symbolise les grandes civilisations qui ont contribué à la mesure du temps."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Le bol percé caché dans le ventre de l'__________.",
          "Indice 2 : Durée exacte d'un cycle de remplissage : ____ minutes.",
          "Indice 3 : Le ________ articulé qui bascule et relève le flotteur."
        ],
        "geoPrompt": "Situe Diyarbakır sur le cours supérieur du Tigre en Anatolie, au carrefour des routes entre Méditerranée, Perse et Asie.",
        "prompts": [
          "Fais l'expérience dans un lavabo : perce un minuscule trou dans un gobelet flottant et chronomètre sa descente !",
          "En quoi le dragon qui relève le bol constitue-t-il une boucle automatique ?",
          "Pourquoi Al-Jazari tenait-il à dessiner chaque pièce pour qu'un artisan puisse la reconstruire ?"
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Donald R. Hill (trad.) — The Book of Knowledge of Ingenious Mechanical Devices / Jo Marchant — Decoding the Heavens (Anticythère)",
          "note": "Pack Explorateur #08 « Machines du Temps » : Schéma flotteur 30 min à expérimenter dans un bol + Sticker Astrolabe & Automate",
          "url": "https://ugearsmodels.com/products/aero-clock"
        },
        {
          "type": "Automates médiévaux",
          "title": "Le Traité mécanique d'Al-Jazari (1206)",
          "note": "Horloges hydrauliques, cames et automates."
        },
        {
          "type": "Maquette & Expérience",
          "title": "Ugears — Aero Clock (horloge murale mécanique en bois à pendule) & ROKR Pendulum Clock",
          "note": "David Macaulay — The Way Things Work Now (Comment ça marche, best-seller illustré)",
          "url": "https://ugearsmodels.com/products/aero-clock"
        }
      ]
    },
    "en": {
      "collection": "Engineering Feats",
      "eraBadge": "Middle Ages · 1206",
      "title": "Al-Jazari's Elephant Clock",
      "location": "Diyarbakır (Ancient Amid) · Anatolia",
      "era": "Book of Ingenious Mechanical Devices · 1206",
      "coordsText": "37° 54′ 39″ N, 40° 13′ 38″ E",
      "sampleQuestion": "A self-resetting robot in 1206?",
      "centralQuestion": "How did a perforated copper bowl hidden inside a brass elephant measure every half hour and reset itself automatically in 1206?",
      "plateTitle": "Water Clock of Four Civilizations · Amid, 1206",
      "plateSource": "PLACE & ERA Visual Archives · Al-Jazari (S-85)",
      "puzzle2dCaption": "Upper Tigris valley and walled city of Amid",
      "puzzle3dCaption": "Sinking float bowl, tipping dragon, and scribe",
      "narrative": "In 1206 at the Artuqid court of Amid, engineer Ismail al-Jazari completed his illustrated compendium of fifty mechanical devices. His Elephant Clock united an Indian elephant, Chinese dragons, an Egyptian phoenix, and Persian carpets around a hidden copper bowl calibrated to sink in exactly thirty minutes.",
      "atmosphere": "As the submerged bowl slowly fills, a wooden scribe rotates across an arc of minutes; at the half-hour mark, a bronze ball drops into a dragon's jaws, tipping it downward to hoist and empty the bowl with a chime of cymbals.",
      "quote": {
        "text": "I have described no device without first constructing it with my own hands and testing its motion by experiment.",
        "author": "Ismail al-Jazari",
        "source": "The Book of Knowledge of Ingenious Mechanical Devices",
        "year": "Amid, 1206"
      },
      "context": "Its closed mechanical feedback loop—where the falling ball powers the dragon that resets the sunken float—stands as a milestone in medieval automation.",
      "quiz": [
        {
          "q": "What hidden mechanism times each 30-minute interval inside the elephant?",
          "options": [
            "A perforated copper bowl (tarjahar) sinking slowly in water",
            "A coiled steel mainspring",
            "A pendulum rod"
          ],
          "answer": 0,
          "explanation": "Water enters a calibrated pinhole so the bowl submerges in precisely thirty minutes."
        },
        {
          "q": "How does the sunken bowl reset itself for the next half hour?",
          "options": [
            "A falling bronze ball tips the dragon, whose chain hoists and empties the bowl",
            "Steam pressure lifts it",
            "An attendant winds a crank"
          ],
          "answer": 0,
          "explanation": "Gravity acting on the bronze ball swings the dragon arm down, pulling the float back up."
        },
        {
          "q": "Why did Al-Jazari combine an elephant, phoenix, and dragons?",
          "options": [
            "To celebrate shared timekeeping traditions of India, Egypt, China, and the Islamic world",
            "To disguise a weapon",
            "To tell weather forecasts"
          ],
          "answer": 0,
          "explanation": "He deliberately honored the global cultures whose sciences converged along Silk Road routes."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Perforated copper bowl hidden inside the __________.",
          "Clue 2: Exact sinking cycle of ____ minutes per chime.",
          "Clue 3: Swinging ________ arm that hoists the bowl back up."
        ],
        "geoPrompt": "Locate Diyarbakır along the upper Tigris River at the crossroads of Anatolia, Mesopotamia, and Silk Road trade.",
        "prompts": [
          "Try floating a cup with a tiny pinhole in a bowl of water and time how evenly it sinks!",
          "Why do engineers call the dragon-and-float reset a feedback loop?",
          "Why were Al-Jazari's step-by-step assembly drawings revolutionary in 1206?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Donald R. Hill (trad.) — The Book of Knowledge of Ingenious Mechanical Devices / Jo Marchant — Decoding the Heavens (Anticythère)",
          "note": "Pack Explorateur #08 « Machines du Temps » : Schéma flotteur 30 min à expérimenter dans un bol + Sticker Astrolabe & Automate",
          "url": "https://ugearsmodels.com/products/aero-clock"
        },
        {
          "type": "Medieval Automata",
          "title": "Al-Jazari's 1206 Compendium",
          "note": "Water clocks, camshafts, and feedback mechanics."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "Ugears — Aero Clock (horloge murale mécanique en bois à pendule) & ROKR Pendulum Clock",
          "note": "David Macaulay — The Way Things Work Now (Comment ça marche, best-seller illustré)",
          "url": "https://ugearsmodels.com/products/aero-clock"
        }
      ]
    }
  },
  {
    "id": "louisbourg",
    "subjectCode": "S-86",
    "code": "N°13",
    "lat": 45.8925,
    "lon": -59.985,
    "unesco": "Lieu historique national",
    "themeKey": "daily",
    "eraKey": "renaissance",
    "baseHearts": 61,
    "keywords": "louisbourg hiver cap breton ile royale nouvelle france 1740 four pain cheminee neige garnison port",
    "shots": [
      {
        "driveId": "media/sujets/S-86/S86-01-officier-compagnies-franches-commis-roi.jpg",
        "r2Url": "media/sujets/S-86/S86-01-officier-compagnies-franches-commis-roi.jpg",
        "code": "01 · Officier des Compa.",
        "fileName": "S86-01-officier-compagnies-franches-commis-roi.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Officier des Compagnies franches et commis du Roi face aux soldats et journaliers deblayant le quai gele",
        "labelEn": "Officier des Compagnies franches et commis du Roi face aux soldats et journaliers deblayant le quai gele"
      },
      {
        "driveId": "media/sujets/S-86/S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "r2Url": "media/sujets/S-86/S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "code": "02 · Charpentiers de ma.",
        "fileName": "S86-02-charpentiers-marine-reparant-neige-chalo.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Charpentiers de marine reparant sous la neige les chaloupes morutieres tirees au sec pour l'hiver a Louisbourg",
        "labelEn": "Charpentiers de marine reparant sous la neige les chaloupes morutieres tirees au sec pour l'hiver a Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "r2Url": "media/sujets/S-86/S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "code": "03 · Traineau a boeufs",
        "fileName": "S86-03-traineau-boeufs-livrant-cordes-bois-chau.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Traineau a boeufs livrant les cordes de bois de chauffage dans les rues enneigees de Louisbourg (v. 1740)",
        "labelEn": "Traineau a boeufs livrant les cordes de bois de chauffage dans les rues enneigees de Louisbourg (v. 1740)"
      },
      {
        "driveId": "media/sujets/S-86/S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "r2Url": "media/sujets/S-86/S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "code": "04 · ★ Les remparts gla.",
        "fileName": "S86-04-hauteur-yeux-sentinelle-remparts-glaces.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "A hauteur d'yeux d'une sentinelle sur les remparts glaces de Louisbourg coupee de l'Europe par la banquise",
        "labelEn": "A hauteur d'yeux d'une sentinelle sur les remparts glaces de Louisbourg coupee de l'Europe par la banquise"
      },
      {
        "driveId": "media/sujets/S-86/S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "r2Url": "media/sujets/S-86/S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "code": "05 · Chasseurs et femmes",
        "fileName": "S86-05-chasseurs-femmes-mi-kmaq-raquettes-appor.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chasseurs et femmes Mi'kmaq en raquettes apportant venaison et fourrures sur toboggan de bouleau a Louisbourg",
        "labelEn": "Chasseurs et femmes Mi'kmaq en raquettes apportant venaison et fourrures sur toboggan de bouleau a Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "r2Url": "media/sujets/S-86/S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "code": "06 · Table d'hiver",
        "fileName": "S86-06-table-hiver-louisbourg-1740-soupe-pois.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Table d'hiver a Louisbourg (1740) : soupe aux pois et lard sale, morue pochee, pain de munition et biere d'epinette",
        "labelEn": "Table d'hiver a Louisbourg (1740) : soupe aux pois et lard sale, morue pochee, pain de munition et biere d'epinette"
      },
      {
        "driveId": "media/sujets/S-86/S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "r2Url": "media/sujets/S-86/S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "code": "07 · Boulangers du Roi",
        "fileName": "S86-07-boulangers-roi-enfournant-pelle-bois-mic.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Boulangers du Roi enfournant a la pelle de bois les miches de trois livres pour la garnison de Louisbourg",
        "labelEn": "Boulangers du Roi enfournant a la pelle de bois les miches de trois livres pour la garnison de Louisbourg"
      },
      {
        "driveId": "media/sujets/S-86/S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "r2Url": "media/sujets/S-86/S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "code": "08 · Hiver 1740",
        "fileName": "S86-08-hiver-1740-louisbourg-famille-autour-atr.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Hiver 1740 a Louisbourg : famille autour de l'atre de pierre, vieux pecheur, mere enceinte, bebe et morue salee",
        "labelEn": "Hiver 1740 a Louisbourg : famille autour de l'atre de pierre, vieux pecheur, mere enceinte, bebe et morue salee"
      },
      {
        "driveId": "media/sujets/S-86/S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "r2Url": "media/sujets/S-86/S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "code": "09 · S86-Louisbourg-Hiv.",
        "fileName": "S86-09-s86-louisbourg-hiver-xviiie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "S86-Louisbourg-Hiver-XVIIIe",
        "labelEn": "S86-Louisbourg-Hiver-XVIIIe"
      },
      {
        "driveId": "media/sujets/S-86/S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "r2Url": "media/sujets/S-86/S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "code": "10 · Barriques de farin.",
        "fileName": "S86-10-reserves-hivernage-magasin-roi-louisbour.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Reserves d'hivernage au Magasin du Roi de Louisbourg : barriques de farine, morue seche, raquettes et haches",
        "labelEn": "Reserves d'hivernage au Magasin du Roi de Louisbourg : barriques de farine, morue seche, raquettes et haches"
      }
    ],
    "fr": {
      "collection": "Vie quotidienne & Métiers",
      "eraBadge": "XVIIIe s. · v. 1740",
      "title": "La forteresse de Louisbourg en hiver",
      "location": "Île Royale (Cap-Breton) · Nouvelle-Écosse",
      "era": "Port fortifié de l'Atlantique · v. 1740",
      "coordsText": "45° 53′ 33″ N, 59° 59′ 06″ O",
      "sampleQuestion": "Hiverner dans une forteresse glacée ?",
      "centralQuestion": "Comment deux mille habitants, pêcheurs et soldats survivaient-ils six mois d'hiver atlantique derrière les remparts verglacés de Louisbourg ?",
      "plateTitle": "Corvées de bois, fours du Roi et brouillard givrant",
      "plateSource": "Archives visuelles PLACE & ERA · Louisbourg (S-86)",
      "puzzle2dCaption": "Rade abritée de Louisbourg à la pointe du Cap-Breton",
      "puzzle3dCaption": "Maisons de pierre et de charpente sous la poudrerie",
      "narrative": "Lorsque les derniers navires marchands regagnent La Rochelle ou les Antilles à l'automne 1740, Louisbourg se referme face aux tempêtes de l'Atlantique Nord. Quatrième port le plus actif d'Amérique l'été, la ville fortifiée dépend désormais de ses greniers à farine, de ses salaisons et d'une immense corvée quotidienne de bois de chauffage.",
      "atmosphere": "Dans les rues balayées de grésil, l'odeur chaude des miches de six livres sortant de la boulangerie du Roi se mêle à la fumée résineuse des cheminées pendant que les traîneaux glissent vers le quai Frédéric.",
      "quote": {
        "text": "L'hiver y est long et chargé de brumes glacées ; une seule garnison consomme des milliers de cordes de bois pour tenir l'humidité hors des casernes.",
        "author": "Correspondance administrative de l'Île Royale",
        "source": "Archives coloniales de Louisbourg",
        "year": "vers 1740"
      },
      "context": "Tout reposait sur l'anticipation maritime : farine de France, pois du Canada, mélasse des Antilles et morue séchée sur place permettaient de tenir jusqu'au dégel du printemps.",
      "quiz": [
        {
          "q": "Quel défi quotidien mobilisait le plus d'efforts à Louisbourg en plein hiver ?",
          "options": [
            "L'approvisionnement en milliers de cordes de bois de chauffage",
            "La récolte des oranges",
            "L'arrosage des jardins"
          ],
          "answer": 0,
          "explanation": "Chauffer les casernes de pierre humides et les fours exigeait d'immenses corvées de bois en forêt."
        },
        {
          "q": "Pourquoi le port de Louisbourg avait-il été établi à cet endroit précis du Cap-Breton ?",
          "options": [
            "Sa rade profonde restait généralement libre de banquise côtière",
            "On y trouvait des mines d'or",
            "Le climat y était tropical"
          ],
          "answer": 0,
          "explanation": "Contrairement au fleuve Saint-Laurent pris dans les glaces, le havre de Louisbourg restait accessible sur l'Atlantique."
        },
        {
          "q": "D'où venaient les vivres stockés dans les magasins du Roi avant l'hiver ?",
          "options": [
            "D'un commerce triangulaire reliant France, Nouvelle-France, Acadie et Antilles",
            "Uniquement des jardins de la ville",
            "Par train"
          ],
          "answer": 0,
          "explanation": "Louisbourg échangeait sa morue séchée contre farine, pois, sel et denrées coloniales."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Les milliers de cordes de ________ nécessaires aux cheminées.",
          "Indice 2 : La ______________ du Roi qui cuisait les rations de pain.",
          "Indice 3 : La ________ séchée, richesse principale du port."
        ],
        "geoPrompt": "Repère l'île du Cap-Breton à l'entrée du golfe du Saint-Laurent. Pourquoi sa position gardait-elle l'accès au Canada ?",
        "prompts": [
          "Compare la vie à Louisbourg en juillet (150 navires au port) et en janvier sous le verglas.",
          "Comment conservait-on le poisson, la viande et les légumes pendant six mois sans électricité ?",
          "Pourquoi les maisons à charpente de bois piqueté gardaient-elles parfois mieux la chaleur que la pierre épaisse ?"
        ]
      },
      "resources": [
        {
          "type": "Histoire vivante",
          "title": "Forteresse de Louisbourg · Parcs Canada",
          "note": "Plus grande reconstruction du XVIIIe siècle en Amérique du Nord.",
          "url": "https://parcs.canada.ca/lhn-nhs/ns/louisbourg"
        }
      ]
    },
    "en": {
      "collection": "Daily Life & Crafts",
      "eraBadge": "18th C. · c. 1740",
      "title": "Fortress of Louisbourg in Winter",
      "location": "Île Royale (Cape Breton) · Nova Scotia",
      "era": "Atlantic Walled Port · c. 1740",
      "coordsText": "45° 53′ 33″ N, 59° 59′ 06″ W",
      "sampleQuestion": "Wintering in an Atlantic fortress?",
      "centralQuestion": "How did two thousand townspeople, fishers, and soldiers endure six months of freezing Atlantic gales inside walled Louisbourg?",
      "plateTitle": "Firewood Sleds, the King's Bakery & Ice-Rimmed Quays",
      "plateSource": "PLACE & ERA Visual Archives · Louisbourg (S-86)",
      "puzzle2dCaption": "Ice-free harbor of Louisbourg on Cape Breton Island",
      "puzzle3dCaption": "Timber-and-stone streetscape beneath winter sleet",
      "narrative": "When the last merchant fleets sailed for France and the Caribbean each autumn around 1740, Louisbourg braced against North Atlantic blizzards. One of Colonial America's busiest summer ports suddenly relied on vaulted flour stores, salted cod, and relentless firewood hauling.",
      "atmosphere": "Along sleet-swept lanes, the warm scent of six-pound loaves from the King's Bakery mingled with spruce smoke pouring from stone chimneys along Quay Frédéric.",
      "quote": {
        "text": "Winter lingers long with freezing sea fogs; keeping dampness from the stone barracks consumes thousands of cords of wood.",
        "author": "Île Royale Colonial Dispatches",
        "source": "Louisbourg Garrison Archives",
        "year": "c. 1740"
      },
      "context": "Survival hinged on maritime logistics: French flour, Canadian peas, Acadian livestock, and West Indian molasses traded against dried Atlantic cod.",
      "quiz": [
        {
          "q": "What winter task demanded constant labor for Louisbourg's households and garrison?",
          "options": [
            "Cutting and hauling thousands of cords of firewood",
            "Picking citrus fruit",
            "Irrigating rice paddies"
          ],
          "answer": 0,
          "explanation": "Damp stone quarters and bread ovens required vast quantities of timber throughout winter."
        },
        {
          "q": "Why did planners build Louisbourg on the tip of Cape Breton Island?",
          "options": [
            "Its deep harbor stayed mostly ice-free year-round unlike the St. Lawrence",
            "It had tropical weather",
            "It sat atop silver mines"
          ],
          "answer": 0,
          "explanation": "Louisbourg guarded the Gulf of St. Lawrence from a sheltered, ice-free Atlantic harbor."
        },
        {
          "q": "What export paid for the flour and supplies stored in Louisbourg's warehouses?",
          "options": [
            "Dried salted Atlantic cod",
            "Silk textiles",
            "Porcelain"
          ],
          "answer": 0,
          "explanation": "Dried cod was the economic engine of Île Royale's Atlantic trade."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Thousands of cords of __________ burned in hearths.",
          "Clue 2: Six-pound loaves baked daily at the King's __________.",
          "Clue 3: Salted Atlantic ____ traded across the ocean."
        ],
        "geoPrompt": "Locate Cape Breton Island at the entrance to the Gulf of St. Lawrence.",
        "prompts": [
          "Contrast daily life on Louisbourg's quays in busy July versus snowbound January.",
          "How did families preserve food for six winter months before refrigeration?",
          "Why was damp ocean cold inside thick stone walls harder to heat than dry inland snow?"
        ]
      },
      "resources": [
        {
          "type": "Living History",
          "title": "Fortress of Louisbourg · Parks Canada",
          "note": "18th-century fortified port in Nova Scotia.",
          "url": "https://parks.canada.ca/lhn-nhs/ns/louisbourg"
        }
      ]
    }
  },
  {
    "id": "phare-tevennec",
    "subjectCode": "S-06",
    "code": "N°14",
    "lat": 48.0717,
    "lon": -4.7981,
    "unesco": "Monument maritime · 1875",
    "themeKey": "forgotten",
    "eraKey": "renaissance",
    "baseHearts": 49,
    "keywords": "tevennec phare bretagne raz de sein ile rocher gardien tempete automatisation 1910",
    "shots": [
      {
        "driveId": "media/sujets/S-06/S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "r2Url": "media/sujets/S-06/S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "code": "01 · Entrée",
        "fileName": "S06-01-entree-caverne-marine-traversant-rocher.jpg",
        "featured": false,
        "stage": "1 - Carte & Site au depart",
        "pixelType": "Reconstitution HD",
        "labelFr": "L'entrée de la caverne sous-marine traversant le rocher de Tévennec où la houle comprime l'air en grondements sourds",
        "labelEn": "L'entrée de la caverne sous-marine traversant le rocher de Tévennec où la houle comprime l'air en grondements sourds"
      },
      {
        "driveId": "media/sujets/S-06/S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "r2Url": "media/sujets/S-06/S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "code": "02 · Maçons bretons pro.",
        "fileName": "S06-02-macons-bretons-profitant-etale-ecueil-te.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maçons bretons profitant de l'étale sur l'écueil de Tévennec pour sceller au fer les premières assises de granit (1872)",
        "labelEn": "Maçons bretons profitant de l'étale sur l'écueil de Tévennec pour sceller au fer les premières assises de granit (1872)"
      },
      {
        "driveId": "media/sujets/S-06/S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "r2Url": "media/sujets/S-06/S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "code": "03 · Chaloupe des Phares",
        "fileName": "S06-03-chaloupe-phares-balises-ravitaillant-tev.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Chaloupe des Phares et Balises ravitaillant Tévennec au palan entre deux lames dans le raz de Sein (v. 1885)",
        "labelEn": "Chaloupe des Phares et Balises ravitaillant Tévennec au palan entre deux lames dans le raz de Sein (v. 1885)"
      },
      {
        "driveId": "media/sujets/S-06/S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "r2Url": "media/sujets/S-06/S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "code": "04 · ★ Lames atlantique.",
        "fileName": "S06-04-tempete-equinoxe-raz-sein-lames-atlantiq.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tempête d'équinoxe sur le raz de Sein : lames atlantiques explosant en gerbes d'écume contre le pignon de Tévennec",
        "labelEn": "Tempête d'équinoxe sur le raz de Sein : lames atlantiques explosant en gerbes d'écume contre le pignon de Tévennec"
      },
      {
        "driveId": "media/sujets/S-06/S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "r2Url": "media/sujets/S-06/S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "code": "05 · Gardien de Tévennec",
        "fileName": "S06-05-gardien-tevennec-polissant-prismes-crist.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Gardien de Tévennec polissant les prismes de cristal de l'optique de Fresnel et remontant le mouvement à poids (v. 1885)",
        "labelEn": "Gardien de Tévennec polissant les prismes de cristal de l'optique de Fresnel et remontant le mouvement à poids (v. 1885)"
      },
      {
        "driveId": "media/sujets/S-06/S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "r2Url": "media/sujets/S-06/S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "code": "06 · Poêle en fonte,",
        "fileName": "S06-06-cuisine-exigue-tevennec-pendant-tempete.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Cuisine exiguë de Tévennec pendant une tempête d'hiver : poêle en fonte, soupe au lard salé, biscuit de mer et eau de pluie",
        "labelEn": "Cuisine exiguë de Tévennec pendant une tempête d'hiver : poêle en fonte, soupe au lard salé, biscuit de mer et eau de pluie"
      },
      {
        "driveId": "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "r2Url": "media/sujets/S-06/S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "code": "07 · Le gardien Quéméne.",
        "fileName": "S06-07-vie-famille-ecueil-v-1895-gardien.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "La vie de famille sur l'écueil (v. 1895) : le gardien Quéméneur, son épouse en coiffe bretonne et leurs enfants par mer calme",
        "labelEn": "La vie de famille sur l'écueil (v. 1895) : le gardien Quéméneur, son épouse en coiffe bretonne et leurs enfants par mer calme"
      },
      {
        "driveId": "media/sujets/S-06/S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "r2Url": "media/sujets/S-06/S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "code": "08 · Veille solitaire",
        "fileName": "S06-08-veille-solitaire-petit-matin-depuis-gale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Veille solitaire au petit matin depuis la galerie de Tévennec face aux courants croisant vers l'île de Sein (v. 1890)",
        "labelEn": "Veille solitaire au petit matin depuis la galerie de Tévennec face aux courants croisant vers l'île de Sein (v. 1890)"
      },
      {
        "driveId": "media/sujets/S-06/S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "r2Url": "media/sujets/S-06/S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "code": "09 · Inspection annuelle",
        "fileName": "S06-09-inspection-annuelle-ingenieur-ponts-chau.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Inspection annuelle de l'ingénieur des Ponts et Chaussées vérifiant le registre de veille avec le gardien de Tévennec",
        "labelEn": "Inspection annuelle de l'ingénieur des Ponts et Chaussées vérifiant le registre de veille avec le gardien de Tévennec"
      },
      {
        "driveId": "media/sujets/S-06/S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "r2Url": "media/sujets/S-06/S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "code": "10 · Février 1910",
        "fileName": "S06-10-fevrier-1910-tevennec-techniciens-phares.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Février 1910 à Tévennec : techniciens des Phares installant les cuves de gaz comprimé du premier feu permanent sans gardien",
        "labelEn": "Février 1910 à Tévennec : techniciens des Phares installant les cuves de gaz comprimé du premier feu permanent sans gardien"
      }
    ],
    "fr": {
      "collection": "Lieux oubliés & Villages abandonnés",
      "eraBadge": "XIXe s. · 1875",
      "title": "Le phare de Tévennec",
      "location": "Raz de Sein, Finistère · Bretagne",
      "era": "Maison-phare isolée · 1875–1910",
      "coordsText": "48° 04′ 18″ N, 4° 47′ 53″ O",
      "sampleQuestion": "Habiter un rocher battu par l'océan ?",
      "centralQuestion": "Comment bâtir et habiter une maison-phare accrochée à un îlot nu balayé par les courants les plus violents de Bretagne ?",
      "plateTitle": "La sentinelle solitaire du raz de Sein",
      "plateSource": "Archives PLACE & ERA · Tévennec (S-06)",
      "puzzle2dCaption": "Courants du raz de Sein et pointe du Raz",
      "puzzle3dCaption": "Tour carrée et pignon face à la houle atlantique",
      "narrative": "Allumé en mars 1875 au nord du redoutable raz de Sein, le phare de Tévennec se dresse sur un écueil sans arbre ni terre où les lames déferlent parfois par-dessus le toit. Vingt-trois gardiens s'y succèdent en trente-cinq ans avant qu'il ne devienne dès 1910 l'un des premiers feux automatisés en mer.",
      "atmosphere": "Quand la tempête résonne dans les failles sous-marines du rocher, l'écume blanche enveloppe les murs de granit scellés au fer tandis que la relève par canot devient impossible pendant des semaines.",
      "quote": {
        "text": "Sur ce rocher étroit où la mer brise de toutes parts, le ravitaillement ne s'arrache qu'à quelques minutes d'accalmie.",
        "author": "Service des Phares et Balises",
        "source": "Notices des feux des côtes de France",
        "year": "Finistère, v. 1880"
      },
      "context": "Face à l'isolement extrême, les ingénieurs y installèrent dès 1910 un feu permanent au gaz sans gardien, transformant la maison habitée en silhouette inhabitée.",
      "quiz": [
        {
          "q": "Dans quel passage maritime redouté se dresse le rocher de Tévennec ?",
          "options": [
            "Le raz de Sein, en Bretagne",
            "Le détroit de Messine",
            "La Manche orientale"
          ],
          "answer": 0,
          "explanation": "Tévennec balise l'entrée nord du raz de Sein face à la pointe du Raz."
        },
        {
          "q": "Pourquoi aucun gardien n'y habite plus depuis 1910 ?",
          "options": [
            "Le feu a été automatisé très tôt à cause des difficultés extrêmes de relève",
            "L'îlot a coulé",
            "Les navires n'y passaient plus"
          ],
          "answer": 0,
          "explanation": "Dès 1910, un brûleur automatique permit d'éviter d'exposer des gardiens sur l'écueil."
        },
        {
          "q": "D'où provenaient les sons sourds qui ont nourri les légendes autour du rocher ?",
          "options": [
            "De l'air et des vagues engouffrés dans une grotte sous-marine traversant l'îlot",
            "D'un volcan",
            "D'une cloche engloutie"
          ],
          "answer": 0,
          "explanation": "Une faille sous-marine comprime l'air sous les coups de houle et fait gronder le rocher."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Allumage du feu en ______ au nord du raz de Sein.",
          "Indice 2 : Faille sous-marine comprimant l'____ sous la houle.",
          "Indice 3 : Automatisation précoce du phare dès ______."
        ],
        "geoPrompt": "Situe la pointe du Raz et l'île de Sein à l'extrémité ouest de la Bretagne.",
        "prompts": [
          "Comment débarquait-on pierres de taille, eau douce et charbon sur un rocher sans port ?",
          "Pourquoi l'isolement psychologique était-il aussi rude que le froid pour les gardiens de mer ?",
          "Quel rôle jouent encore les phares à l'époque du GPS ?"
        ]
      },
      "resources": [
        {
          "type": "Patrimoine maritime",
          "title": "Les phares d'enfer de la mer d'Iroise",
          "note": "Architecture en mer ouverte et vie des gardiens."
        }
      ]
    },
    "en": {
      "collection": "Forgotten Places",
      "eraBadge": "19th C. · 1875",
      "title": "Tévennec Lighthouse",
      "location": "Raz de Sein, Brittany · France",
      "era": "Offshore Keeper's Rock · 1875–1910",
      "coordsText": "48° 04′ 18″ N, 4° 47′ 53″ W",
      "sampleQuestion": "Living on a wave-swept rock?",
      "centralQuestion": "How did engineers build—and keepers endure—a lighthouse clinging to a barren reef in Brittany's fiercest tidal race?",
      "plateTitle": "Solitary Sentinel of the Raz de Sein",
      "plateSource": "PLACE & ERA Archives · Tévennec (S-06)",
      "puzzle2dCaption": "Tidal currents of the Raz de Sein off western Brittany",
      "puzzle3dCaption": "Granite keeper's house and square beacon tower",
      "narrative": "First lit in March 1875 north of the treacherous Raz de Sein, Tévennec stands atop a treeless crag where Atlantic breakers leap clear over the roof. Twenty-three keepers rotated through its solitary watch before engineers automated the beacon in 1910.",
      "atmosphere": "When winter swells boom through sea caves beneath the reef, salt spray sheets across iron-pinned granite walls and relief boats wait weeks for a calm tide.",
      "quote": {
        "text": "Upon this narrow crag where seas break from every quarter, landing supplies must be seized in brief minutes of slack water.",
        "author": "French Lighthouse Service",
        "source": "Coastal Beacon Records",
        "year": "Finistère, c. 1880"
      },
      "context": "Because boat reliefs proved so perilous, engineers fitted an unmanned gas burner in 1910, leaving the stone house empty above the surf.",
      "quiz": [
        {
          "q": "Which dangerous strait does Tévennec guard?",
          "options": [
            "The Raz de Sein off Brittany",
            "The Strait of Dover",
            "Gibraltar"
          ],
          "answer": 0,
          "explanation": "Tévennec marks the northern approach to the Raz de Sein."
        },
        {
          "q": "Why did keepers stop living on Tévennec in 1910?",
          "options": [
            "Engineers installed an early automated gas light due to perilous reliefs",
            "Ships stopped using lighthouses",
            "The tower collapsed"
          ],
          "answer": 0,
          "explanation": "Early automation spared keepers from dangerous winter landings."
        },
        {
          "q": "What natural feature caused eerie groaning sounds beneath the house?",
          "options": [
            "Waves compressing air inside an underwater cavern",
            "Volcanic vents",
            "Whales"
          ],
          "answer": 0,
          "explanation": "Ocean swells rushing into a sea cave beneath the rock produced booming echoes."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Beacon lit in ______ above the Raz de Sein.",
          "Clue 2: Sea cavern compressing ____ beneath breaking swells.",
          "Clue 3: Automated without resident keepers in ______."
        ],
        "geoPrompt": "Locate western Brittany jutting into the Atlantic Ocean.",
        "prompts": [
          "How did masons anchor first courses of stone onto wave-washed rock between tides?",
          "What supplies had to last months when storms prevented boat landings?",
          "Why do mariners still maintain visual beacons alongside satellite navigation?"
        ]
      },
      "resources": [
        {
          "type": "Maritime Heritage",
          "title": "Offshore Lighthouses of the Iroise Sea",
          "note": "Wave-swept granite towers of Brittany."
        }
      ]
    }
  },
  {
    "id": "oracle-delphes",
    "subjectCode": "S-51",
    "code": "N°15",
    "lat": 38.4824,
    "lon": 22.501,
    "unesco": "UNESCO 393",
    "themeKey": "myths",
    "eraKey": "neolithic",
    "baseHearts": 55,
    "keywords": "delphes oracle apollon pythie grece antique mont parnasse voie sacree omphalos sanctuaire",
    "shots": [
      {
        "driveId": "media/sujets/S-51/S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "r2Url": "media/sujets/S-51/S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "code": "01 · La Pythie",
        "fileName": "S51-01-adyton-temple-apollon-delphes-pythie-hau.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Dans l'adyton du temple d'Apollon à Delphes : la Pythie sur le haut trépied de bronze, rameau de laurier et prêtres (Ve s. av. J.-C.)",
        "labelEn": "Dans l'adyton du temple d'Apollon à Delphes : la Pythie sur le haut trépied de bronze, rameau de laurier et prêtres (Ve s. av. J.-C.)"
      },
      {
        "driveId": "media/sujets/S-51/S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "r2Url": "media/sujets/S-51/S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "code": "02 · Maçons grecs ajust.",
        "fileName": "S51-02-macons-grecs-ajustant-fil-plomb-blocs.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Maçons grecs ajustant au fil à plomb les blocs courbes sans mortier du grand mur polygonal parasismique de Delphes (VIe s. av. J.-C.)",
        "labelEn": "Maçons grecs ajustant au fil à plomb les blocs courbes sans mortier du grand mur polygonal parasismique de Delphes (VIe s. av. J.-C.)"
      },
      {
        "driveId": "media/sujets/S-51/S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "r2Url": "media/sujets/S-51/S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "code": "03 · Savoir-faire techn.",
        "fileName": "S51-03-sanctuaire-oracle-delphes-savoir-faire-t.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Savoir-faire technique et outillage historique attesté",
        "labelEn": "Sanctuaire et Oracle de Delphes : Savoir-faire technique et outillage historique attesté"
      },
      {
        "driveId": "media/sujets/S-51/S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "r2Url": "media/sujets/S-51/S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "code": "04 · Transport des maté.",
        "fileName": "S51-04-sanctuaire-oracle-delphes-transport-mate.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Transport des matériaux et voies d'acheminement traditionnelles",
        "labelEn": "Sanctuaire et Oracle de Delphes : Transport des matériaux et voies d'acheminement traditionnelles"
      },
      {
        "driveId": "media/sujets/S-51/S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "r2Url": "media/sujets/S-51/S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "code": "05 · ★ Vue plongeante",
        "fileName": "S51-05-vue-plongeante-hauteur-yeux-depuis-gradi.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Vue plongeante à hauteur d'yeux depuis les gradins calcaires du théâtre de Delphes sur le temple d'Apollon en couleurs",
        "labelEn": "Vue plongeante à hauteur d'yeux depuis les gradins calcaires du théâtre de Delphes sur le temple d'Apollon en couleurs"
      },
      {
        "driveId": "media/sujets/S-51/S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "r2Url": "media/sujets/S-51/S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "code": "06 · Lumière de l'aube",
        "fileName": "S51-06-lumiere-aube-pronaos-dorique-temple-apol.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "Lumière de l'aube sur le pronaos dorique du temple d'Apollon et l'autel de Chios au cœur du sanctuaire de Delphes",
        "labelEn": "Lumière de l'aube sur le pronaos dorique du temple d'Apollon et l'autel de Chios au cœur du sanctuaire de Delphes"
      },
      {
        "driveId": "media/sujets/S-51/S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "r2Url": "media/sujets/S-51/S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "code": "07 · Vie matérielle, ge.",
        "fileName": "S51-07-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      },
      {
        "driveId": "media/sujets/S-51/S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "r2Url": "media/sujets/S-51/S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "code": "08 · Galettes d'orge ma.",
        "fileName": "S51-08-halte-pelerins-oliviers-delphes-galettes.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Halte des pèlerins sous les oliviers de Delphes : galettes d'orge maza, fromage de chèvre, figues, miel et amphores",
        "labelEn": "Halte des pèlerins sous les oliviers de Delphes : galettes d'orge maza, fromage de chèvre, figues, miel et amphores"
      },
      {
        "driveId": "media/sujets/S-51/S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "r2Url": "media/sujets/S-51/S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "code": "09 · Vie familiale inte.",
        "fileName": "S51-09-sanctuaire-oracle-delphes-vie-familiale.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
      },
      {
        "driveId": "media/sujets/S-51/S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "r2Url": "media/sujets/S-51/S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "code": "10 · Vie matérielle, ge.",
        "fileName": "S51-10-sanctuaire-oracle-delphes-vie-materielle.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
        "labelEn": "Sanctuaire et Oracle de Delphes : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
      }
    ],
    "fr": {
      "collection": "Mythologies, Légendes & Sanctuaires",
      "eraBadge": "Antiquité · VIe–IVe s. av. n. è.",
      "title": "Sanctuaire et Oracle de Delphes",
      "location": "Mont Parnasse, Phocide · Grèce",
      "era": "Grèce classique · VIe–IVe s. av. J.-C.",
      "coordsText": "38° 28′ 57″ N, 22° 30′ 04″ E",
      "sampleQuestion": "Pourquoi tout un monde consultait Delphes ?",
      "centralQuestion": "Comment un sanctuaire accroché aux falaises abruptes du mont Parnasse est-il devenu l'arbitre spirituel et diplomatique du monde grec ?",
      "plateTitle": "La Voie Sacrée et les terrasses d'Apollon",
      "plateSource": "Archives PLACE & ERA · Delphes (S-51)",
      "puzzle2dCaption": "Golfe de Corinthe et cirque rocheux des Phédriades",
      "puzzle3dCaption": "Terrasses polygonales, Trésors et temple d'Apollon",
      "narrative": "Suspendu à six cents mètres au-dessus d'une vallée d'oliviers descendant vers le golfe de Corinthe, Delphes était pour les Grecs l'Omphalos — le nombril du monde. Cités rivales, colons en partance et souverains étrangers gravissaient la Voie Sacrée en lacets avant d'interroger la Pythie.",
      "atmosphere": "Sous les hautes falaises dorées des Phédriades où résonne l'eau glacée de la fontaine Castalie, chaque cité exposait ses offrandes de bronze et ses petits temples-trésors le long de la montée.",
      "quote": {
        "text": "Connais-toi toi-même — et rien de trop : telles étaient les maximes gravées à l'entrée du temple d'Apollon.",
        "author": "Pausanias",
        "source": "Description de la Grèce (Livre X, Phocide)",
        "year": "IIe siècle"
      },
      "context": "Maintenu par d'admirables murs de soutènement à joints polygonaux parasismiques, le sanctuaire servait aussi de carrefour d'information où se croisaient navigateurs et ambassadeurs de toute la Méditerranée.",
      "quiz": [
        {
          "q": "Comment les Grecs appelaient-ils la pierre marquant à Delphes le « centre du monde » ?",
          "options": [
            "L'Omphalos",
            "L'Obélisque",
            "L'Acropole"
          ],
          "answer": 0,
          "explanation": "L'Omphalos (« nombril ») marquait symboliquement le centre de la Terre dans le sanctuaire."
        },
        {
          "q": "Pourquoi les murs de soutènement de Delphes utilisent-ils des pierres polygonales emboîtées ?",
          "options": [
            "Pour mieux résister aux séismes fréquents du mont Parnasse",
            "Par manque de ciseaux",
            "Pour imiter des écailles"
          ],
          "answer": 0,
          "explanation": "Les joints courbes et polygonaux dissipent les secousses sismiques sans se fissurer en ligne droite."
        },
        {
          "q": "Quel rôle concret Delphes jouait-il avant la fondation d'une nouvelle colonie grecque ?",
          "options": [
            "Carrefour d'arbitrage et de renseignements géographiques entre marins et cités",
            "Chantier naval",
            "Grenier à blé"
          ],
          "answer": 0,
          "explanation": "Les délégations venues de toute la Méditerranée faisaient du sanctuaire un centre d'information unique."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : La pierre sacrée nommée __________ (centre du monde).",
          "Indice 2 : La prêtresse d'Apollon appelée la ________.",
          "Indice 3 : Le mur ____________ conçu pour résister aux séismes."
        ],
        "geoPrompt": "Situe le mont Parnasse au nord du golfe de Corinthe en Grèce centrale.",
        "prompts": [
          "Pourquoi une réponse formulée en énigme obligeait-elle les citoyens à débattre prudemment ?",
          "Comment les architectes ont-ils bâti un théâtre et un stade sur un versant aussi raide ?",
          "Que signifient encore aujourd'hui les maximes « Connais-toi toi-même » et « Rien de trop » ?"
        ]
      },
      "resources": [
        {
          "type": "Ouvrage de référence",
          "title": "Homère — L'Odyssée (éd. abrégée illustrée / Folio) & Stephen Fry — Mythos / Heroes",
          "note": "Pack Explorateur #10 « Mythes & Repères Réels » : Carte Méditerranée (trajet mythique vs vents réels) + Planche de 6 Stickers Sceaux Antiques",
          "url": "https://www.goodreads.com/en/book/show/64239.Pyramid"
        },
        {
          "type": "Monde antique",
          "title": "Sanctuaire panhellénique de Delphes (UNESCO)",
          "note": "Architecture en terrasses et traditions civiques grecques."
        },
        {
          "type": "Maquette & Expérience",
          "title": "LEGO Architecture / Icons — Parthénon / Grèce antique & Casse-tête carte de la Méditerranée antique",
          "note": "National Geographic / Usborne — Illustrated Greek Myths (album illustré famille)",
          "url": "https://www.goodreads.com/en/book/show/64239.Pyramid"
        }
      ]
    },
    "en": {
      "collection": "Myths & Sanctuaries",
      "eraBadge": "Antiquity · 6th–4th C. BCE",
      "title": "Sanctuary & Oracle of Delphi",
      "location": "Mount Parnassus, Phocis · Greece",
      "era": "Classical Greece · 6th–4th C. BCE",
      "coordsText": "38° 28′ 57″ N, 22° 30′ 04″ E",
      "sampleQuestion": "Why did rival cities consult Delphi?",
      "centralQuestion": "How did a cliffside sanctuary high on Mount Parnassus become the spiritual and diplomatic crossroads of the ancient Mediterranean?",
      "plateTitle": "The Sacred Way & Terraces of Apollo",
      "plateSource": "PLACE & ERA Archives · Delphi (S-51)",
      "puzzle2dCaption": "Gulf of Corinth and twin cliffs of Mount Parnassus",
      "puzzle3dCaption": "Polygonal retaining walls and Temple of Apollo",
      "narrative": "Perched six hundred meters above an olive-filled gorge sloping toward the Gulf of Corinth, Delphi held the Omphalos—the symbolic navel of the ancient Greek world. Rival city-states, prospective colonists, and envoys climbed the switchback Sacred Way to consult the Pythia.",
      "atmosphere": "Beneath towering limestone cliffs beside icy Castalian spring water, rival cities lined the steep path with marble treasuries and bronze offerings.",
      "quote": {
        "text": "Know thyself—and nothing in excess: these maxims greeted every pilgrim at the forecourt of Apollo's temple.",
        "author": "Pausanias",
        "source": "Description of Greece (Book X)",
        "year": "2nd Century CE"
      },
      "context": "Engineered with earthquake-resistant polygonal masonry terraces, Delphi also functioned as an unmatched clearinghouse of maritime geography and diplomacy.",
      "quiz": [
        {
          "q": "What carved stone at Delphi symbolized the center of the Earth?",
          "options": [
            "The Omphalos",
            "The Rosetta Stone",
            "The Parthenon frieze"
          ],
          "answer": 0,
          "explanation": "The Omphalos ('navel') marked the mythic meeting point of Zeus's two eagles."
        },
        {
          "q": "Why did builders lock curved polygonal blocks into Delphi's retaining wall?",
          "options": [
            "To withstand frequent earthquakes on Mount Parnassus",
            "To save bronze tools",
            "To channel water"
          ],
          "answer": 0,
          "explanation": "Interlocking multi-angled joints absorb seismic tremors without shearing along straight lines."
        },
        {
          "q": "Beyond prophecy, what practical role did Delphi play for Greek expeditions?",
          "options": [
            "A neutral diplomatic hub rich in geographic news from across the Mediterranean",
            "A shipyard",
            "A silver mint"
          ],
          "answer": 0,
          "explanation": "Envoys and sailors constantly exchanged news of coastlines, harbors, and alliances there."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Sacred stone called the __________ ('navel of the world').",
          "Clue 2: Priestess of Apollo known as the ________.",
          "Clue 3: Earthquake-resistant ____________ stone wall."
        ],
        "geoPrompt": "Locate Mount Parnassus just north of the Gulf of Corinth in central Greece.",
        "prompts": [
          "Why did ambiguous oracle riddles encourage citizens to weigh decisions carefully?",
          "How did neutral sanctuaries allow rival cities to meet peacefully?",
          "What do the inscriptions 'Know thyself' and 'Nothing in excess' mean to you?"
        ]
      },
      "resources": [
        {
          "type": "Reference Book",
          "title": "Homère — L'Odyssée (éd. abrégée illustrée / Folio) & Stephen Fry — Mythos / Heroes",
          "note": "Pack Explorateur #10 « Mythes & Repères Réels » : Carte Méditerranée (trajet mythique vs vents réels) + Planche de 6 Stickers Sceaux Antiques",
          "url": "https://www.goodreads.com/en/book/show/64239.Pyramid"
        },
        {
          "type": "Classical Antiquity",
          "title": "Archaeological Site of Delphi (UNESCO)",
          "note": "Terraced mountain sanctuary and Greek civic culture."
        },
        {
          "type": "Scale Model & STEM Kit",
          "title": "LEGO Architecture / Icons — Parthénon / Grèce antique & Casse-tête carte de la Méditerranée antique",
          "note": "National Geographic / Usborne — Illustrated Greek Myths (album illustré famille)",
          "url": "https://www.goodreads.com/en/book/show/64239.Pyramid"
        }
      ]
    }
  },
  {
    "id": "constantinople-1453",
    "subjectCode": "S-30",
    "code": "N°16",
    "lat": 41.0082,
    "lon": 28.9784,
    "unesco": "Murailles Théodosiennes",
    "themeKey": "turning",
    "eraKey": "medieval",
    "baseHearts": 59,
    "keywords": "constantinople 1453 murailles theodosiennes corne or chaine canon bosphore tournant histoire",
    "shots": [
      {
        "driveId": "media/sujets/S-30/S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "r2Url": "media/sujets/S-30/S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "code": "01 · Constantin XI, cap.",
        "fileName": "S30-01-chemin-ronde-saint-romain-constantin-xi.jpg",
        "featured": false,
        "stage": "2 - Personnages & Visionnaires",
        "pixelType": "Reconstitution HD",
        "labelFr": "Sur le chemin de ronde de Saint-Romain : Constantin XI, capitaines génois en armure milanaise et artisans volontaires",
        "labelEn": "Sur le chemin de ronde de Saint-Romain : Constantin XI, capitaines génois en armure milanaise et artisans volontaires"
      },
      {
        "driveId": "media/sujets/S-30/S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "r2Url": "media/sujets/S-30/S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "code": "02 · Fossé, avant-mur",
        "fileName": "S30-02-coupe-vivante-triple-enceinte-theodosien.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Coupe vivante de la triple enceinte théodosienne de Constantinople (1453) : fossé, avant-mur et chaînages de brique rouge",
        "labelEn": "Coupe vivante de la triple enceinte théodosienne de Constantinople (1453) : fossé, avant-mur et chaînages de brique rouge"
      },
      {
        "driveId": "media/sujets/S-30/S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "r2Url": "media/sujets/S-30/S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "code": "03 · Tailleurs de pierre",
        "fileName": "S30-03-tailleurs-pierre-calibrant-gabarit-bois.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Tailleurs de pierre calibrant au gabarit de bois les grands boulets sphériques en granit pour les bombardes de 1453",
        "labelEn": "Tailleurs de pierre calibrant au gabarit de bois les grands boulets sphériques en granit pour les bombardes de 1453"
      },
      {
        "driveId": "media/sujets/S-30/S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "r2Url": "media/sujets/S-30/S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "code": "04 · Artilleurs et fond.",
        "fileName": "S30-04-artilleurs-fondeurs-calant-gigantesque-b.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Artilleurs et fondeurs calant la gigantesque bombarde de bronze d'Orban et ses boulets de granit face à la porte Saint-Romain",
        "labelEn": "Artilleurs et fondeurs calant la gigantesque bombarde de bronze d'Orban et ses boulets de granit face à la porte Saint-Romain"
      },
      {
        "driveId": "media/sujets/S-30/S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "r2Url": "media/sujets/S-30/S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "code": "05 · Aube du 22",
        "fileName": "S30-05-aube-22-avril-1453-bufs-marins.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Aube du 22 avril 1453 : bœufs et marins ottomans hissant les fustes sur une voie de madriers graissés par-dessus Galata",
        "labelEn": "Aube du 22 avril 1453 : bœufs et marins ottomans hissant les fustes sur une voie de madriers graissés par-dessus Galata"
      },
      {
        "driveId": "media/sujets/S-30/S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "r2Url": "media/sujets/S-30/S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "code": "06 · Coulée du bronze",
        "fileName": "S30-06-fonderie-campagne-ottomane-coulee-bronze.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Fonderie de campagne ottomane : coulée du bronze en fusion d'une grande bombarde de siège (printemps 1453)",
        "labelEn": "Fonderie de campagne ottomane : coulée du bronze en fusion d'une grande bombarde de siège (printemps 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "r2Url": "media/sujets/S-30/S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "code": "07 · Assemblage du pont",
        "fileName": "S30-07-assemblage-pont-flottant-tonneaux-bois-f.jpg",
        "featured": false,
        "stage": "3 - Construction & Ingenierie",
        "pixelType": "Reconstitution HD",
        "labelFr": "Assemblage du pont flottant sur tonneaux de bois franchissant la Corne d'Or face aux Blachernes (mai 1453)",
        "labelEn": "Assemblage du pont flottant sur tonneaux de bois franchissant la Corne d'Or face aux Blachernes (mai 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "r2Url": "media/sujets/S-30/S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "code": "08 · ★ Forteresse de Ru.",
        "fileName": "S30-08-forteresse-rumeli-hisari-controlant-goul.jpg",
        "featured": true,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La forteresse de Rumeli Hisari contrôlant le goulet le plus étroit du Bosphore entre l'Asie et l'Europe (1452--1453)",
        "labelEn": "La forteresse de Rumeli Hisari contrôlant le goulet le plus étroit du Bosphore entre l'Asie et l'Europe (1452--1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "r2Url": "media/sujets/S-30/S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "code": "09 · Grande chaîne",
        "fileName": "S30-09-grande-chaine-fer-forge-soutenue-radeaux.jpg",
        "featured": false,
        "stage": "4 - Resultat final acheve",
        "pixelType": "Reconstitution HD",
        "labelFr": "La grande chaîne en fer forgé soutenue par des radeaux de bois verrouillant l'entrée de la Corne d'Or (avril 1453)",
        "labelEn": "La grande chaîne en fer forgé soutenue par des radeaux de bois verrouillant l'entrée de la Corne d'Or (avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "r2Url": "media/sujets/S-30/S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "code": "10 · Puisage en citerne",
        "fileName": "S30-10-ravitaillement-famille-constantinople-pe.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Ravitaillement d'une famille de Constantinople pendant le siège : puisage en citerne voûtée, pain d'orge, olives et poisson salé",
        "labelEn": "Ravitaillement d'une famille de Constantinople pendant le siège : puisage en citerne voûtée, pain d'orge, olives et poisson salé"
      },
      {
        "driveId": "media/sujets/S-30/S30-11-familles-toutes-generations-reunies-port.jpg",
        "r2Url": "media/sujets/S-30/S30-11-familles-toutes-generations-reunies-port.jpg",
        "code": "11 · Familles toutes gé.",
        "fileName": "S30-11-familles-toutes-generations-reunies-port.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Familles toutes générations réunies sous les portiques de marbre et de brique de Constantinople au printemps 1453",
        "labelEn": "Familles toutes générations réunies sous les portiques de marbre et de brique de Constantinople au printemps 1453"
      },
      {
        "driveId": "media/sujets/S-30/S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "r2Url": "media/sujets/S-30/S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "code": "12 · Campement ottoman.",
        "fileName": "S30-12-campement-ottoman-deploye-face-triple-en.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Campement ottoman déployé face à la triple enceinte théodosienne au lever du jour (avril 1453)",
        "labelEn": "Campement ottoman déployé face à la triple enceinte théodosienne au lever du jour (avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "r2Url": "media/sujets/S-30/S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "code": "13 · Mineurs serbes",
        "fileName": "S30-13-mineurs-serbes-novo-brdo-etayant-galerie.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Mineurs serbes de Novo Brdo étayant une galerie de sape souterraine sous les Blachernes (mai 1453)",
        "labelEn": "Mineurs serbes de Novo Brdo étayant une galerie de sape souterraine sous les Blachernes (mai 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "r2Url": "media/sujets/S-30/S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "code": "14 · Caraques génoises",
        "fileName": "S30-14-caraques-genoises-imperiales-forcant-blo.jpg",
        "featured": false,
        "stage": "5 - Vie quotidienne sur place",
        "pixelType": "Reconstitution HD",
        "labelFr": "Caraques génoises et impériales forçant le blocus des fustes ottomanes en mer de Marmara (20 avril 1453)",
        "labelEn": "Caraques génoises et impériales forçant le blocus des fustes ottomanes en mer de Marmara (20 avril 1453)"
      },
      {
        "driveId": "media/sujets/S-30/S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "r2Url": "media/sujets/S-30/S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "code": "15 · Habitants, femmes",
        "fileName": "S30-15-nuit-breche-lycus-mai-1453-habitants.jpg",
        "featured": false,
        "stage": "6 - Archives & Heritage",
        "pixelType": "Reconstitution HD",
        "labelFr": "Nuit sur la brèche du Lycus (mai 1453) : habitants, femmes et soldats rebouchant le rempart avec des tonneaux de terre",
        "labelEn": "Nuit sur la brèche du Lycus (mai 1453) : habitants, femmes et soldats rebouchant le rempart avec des tonneaux de terre"
      }
    ],
    "fr": {
      "collection": "Grands tournants & Révolutions",
      "eraBadge": "Tournant · 1453",
      "title": "Les Murailles de Constantinople",
      "location": "Corne d'Or & Bosphore · Istanbul",
      "era": "Le grand basculement · Printemps 1453",
      "coordsText": "41° 00′ 30″ N, 28° 58′ 42″ E",
      "sampleQuestion": " mille ans de remparts face au canon ?",
      "centralQuestion": "Comment le triple rempart réputé imprenable pendant mille ans a-t-il affronté en 1453 la naissance de l'artillerie géante et le transport d'une flotte par-dessus une colline ?",
      "plateTitle": "Triple enceinte théodosienne et chaîne de la Corne d'Or",
      "plateSource": "Archives PLACE & ERA · Constantinople (S-30)",
      "puzzle2dCaption": "Péninsule triangulaire entre mer de Marmara et Corne d'Or",
      "puzzle3dCaption": "Fossé, avant-mur et lits de briques parasismiques",
      "narrative": "Érigées au Ve siècle, les murailles terrestres de Théodose alternent pierre calcaire et chaînages de brique rouge sur trois lignes successives. Pendant dix siècles, vingt sièges s'y brisent — jusqu'au printemps 1453 où la fonderie de bronze et une manœuvre navale inédite changent l'art des fortifications dans tout l'Ancien Monde.",
      "atmosphere": "Une lourde chaîne de fer tendue sur des flotteurs de bois ferme l'entrée de la Corne d'Or, tandis qu'à l'aube du 22 avril soixante-dix navires glissent sur une voie de madriers graissés par-dessus les collines de Galata.",
      "quote": {
        "text": "On vit alors une chose incroyable : des navires voguer sur la terre ferme par-dessus la colline comme s'ils fendaient les flots.",
        "author": "Niccolò Barbaro",
        "source": "Journal du siège de Constantinople",
        "year": "Avril 1453"
      },
      "context": "Ce tournant de 1453 marque le passage des hautes courtines verticales médiévales aux fortifications basses bastionnées et redessine les routes commerciales entre Europe et Asie.",
      "quiz": [
        {
          "q": "Pourquoi les murailles de Théodose alternent-elles pierre blanche et bandes de brique rouge ?",
          "options": [
            "Ces chaînages souples de brique et mortier absorbent les séismes et les chocs",
            "Pour décorer la route",
            "Faute de pierre"
          ],
          "answer": 0,
          "explanation": "Les lits de briques liés au mortier de tuileau amortissaient les tremblements de terre."
        },
        {
          "q": "Quel obstacle bloquait l'entrée maritime de la Corne d'Or ?",
          "options": [
            "Une gigantesque chaîne de fer soutenue par des radeaux de bois",
            "Un mur de pierre sous-marin",
            "Des filets de chanvre"
          ],
          "answer": 0,
          "explanation": "La grande chaîne tendue entre Eugéniou et Galata interdisait l'accès au port intérieur."
        },
        {
          "q": "Comment l'architecture défensive a-t-elle évolué après 1453 ?",
          "options": [
            "Les hauts murs fins ont cédé la place à des remparts bas, épais et bastionnés",
            "On a cessé de bâtir des forts",
            "On a construit uniquement en bois"
          ],
          "answer": 0,
          "explanation": "Face au canon de siège, les ingénieurs de la Renaissance ont inventé le tracé à l'italienne bas et taluté."
        }
      ],
      "worksheet": {
        "labels": [
          "Indice 1 : Triple ligne de défense : fossé, avant-mur et grand __________.",
          "Indice 2 : Grande ________ de fer fermant l'estuaire de la Corne d'Or.",
          "Indice 3 : Navires hissés sur des madriers par-dessus la colline de ________."
        ],
        "geoPrompt": "Situe le détroit du Bosphore reliant la mer Noire à la mer de Marmara, au carrefour de l'Europe et de l'Asie.",
        "prompts": [
          "Comment la géographie d'une péninsule entourée d'eau sur trois côtés aidait-elle la défense ?",
          "Pourquoi ce tournant de 1453 a-t-il poussé marins portugais et espagnols à chercher d'autres routes océaniques ?",
          "Observe comment une innovation technique transforme brusquement l'architecture d'une époque."
        ]
      },
      "resources": [
        {
          "type": "Tournant historique",
          "title": "Les Murailles terrestres d'Istanbul (UNESCO)",
          "note": "Génie militaire tardo-antique et bascule de 1453.",
          "url": "https://whc.unesco.org/fr/list/356/"
        }
      ]
    },
    "en": {
      "collection": "Turning Points",
      "eraBadge": "Turning Point · 1453",
      "title": "Walls of Constantinople",
      "location": "Golden Horn & Bosphorus · Istanbul",
      "era": "The Great Pivot · Spring 1453",
      "coordsText": "41° 00′ 30″ N, 28° 58′ 42″ E",
      "sampleQuestion": "1,000-year walls vs. giant bronze cannon?",
      "centralQuestion": "How did triple land walls that stood unconquered for a millennium face giant bronze artillery and ships hauled overland across a hill in 1453?",
      "plateTitle": "Triple Theodosian Walls & Chain of the Golden Horn",
      "plateSource": "PLACE & ERA Archives · Constantinople (S-30)",
      "puzzle2dCaption": "Triangular peninsula between Marmara and the Golden Horn",
      "puzzle3dCaption": "Moat, outer terrace, and earthquake-proof brick bands",
      "narrative": "Built in the 5th century, the Theodosian Land Walls layered limestone courses with shock-absorbing red brick bands across three defensive lines. For ten centuries they repelled every siege—until spring 1453 brought heavy bronze artillery and a daring overland portage of seventy ships.",
      "atmosphere": "A massive iron boom chain floated on wooden pontoons sealed the Golden Horn harbor until greased timber rollers carried galleys straight over the hills of Galata at dawn on April 22.",
      "quote": {
        "text": "Then was seen an astonishing feat: ships sailing across dry land over the hillcrest as though cleaving the waves.",
        "author": "Niccolò Barbaro",
        "source": "Diary of the Siege of Constantinople",
        "year": "April 1453"
      },
      "context": "The 1453 turning point ended the era of tall vertical medieval curtain walls, ushered in low angled bastions, and reshaped global trade routes.",
      "quiz": [
        {
          "q": "Why do the Theodosian Walls alternate white limestone with bands of red brick?",
          "options": [
            "Flexible brick-and-mortar courses absorb earthquake shocks and impacts",
            "Purely to mark royal colors",
            "Stone ran short"
          ],
          "answer": 0,
          "explanation": "Crushed-brick mortar bands acted as seismic shock absorbers across the wall."
        },
        {
          "q": "What barrier closed the mouth of the Golden Horn harbor?",
          "options": [
            "A heavy forged-iron chain buoyed on wooden floats",
            "A sunken stone dam",
            "Copper nets"
          ],
          "answer": 0,
          "explanation": "A giant iron chain stretched from Old Constantinople to Galata blocked enemy fleets."
        },
        {
          "q": "How did fortification design change across Europe and Asia after 1453?",
          "options": [
            "Tall thin stone walls gave way to low, thick earthen-backed bastions",
            "Cities abandoned walls completely",
            "Towers grew twice as tall"
          ],
          "answer": 0,
          "explanation": "Artillery prompted Renaissance engineers to design low, sloped trace italienne bastions."
        }
      ],
      "worksheet": {
        "labels": [
          "Clue 1: Triple defense of moat, outer wall, and inner __________.",
          "Clue 2: Floating iron ________ sealing the Golden Horn.",
          "Clue 3: Galleys hauled on greased timbers over ________ hill."
        ],
        "geoPrompt": "Locate the Bosphorus Strait linking the Black Sea and Sea of Marmara between Europe and Asia.",
        "prompts": [
          "How did sitting on a triangular peninsula simplify defending the city for a thousand years?",
          "Why did 1453 accelerate Atlantic ocean voyages seeking direct spice routes?",
          "How does one breakthrough technology force architecture to reinvent itself?"
        ]
      },
      "resources": [
        {
          "type": "Historical Pivot",
          "title": "Theodosian Walls of Istanbul (UNESCO)",
          "note": "Late antique engineering and the 1453 turning point.",
          "url": "https://whc.unesco.org/en/list/356/"
        }
      ]
    }
  }
];
const EXTRA_SHOTS = {
  "rani-ki-vav": [
    {
      "driveId": "media/sujets/EP-02/EP02-01-carte-historique-gujarat-1896.jpg",
      "r2Url": "media/sujets/EP-02/EP02-01-carte-historique-gujarat-1896.jpg",
      "code": "01 · Carte historique",
      "fileName": "EP02-01-carte-historique-gujarat-1896.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Archive >100 ans",
      "labelFr": "Carte historique du Gujarat (1896)",
      "labelEn": "Carte historique du Gujarat (1896)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-02-reine-udayamati-maitre-architecte-sthapa.jpg",
      "r2Url": "media/sujets/EP-02/EP02-02-reine-udayamati-maitre-architecte-sthapa.jpg",
      "code": "02 · Reine Udayamati",
      "fileName": "EP02-02-reine-udayamati-maitre-architecte-sthapa.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "La reine Udayamati et le maître architecte sthapati inspectant les tailleurs de grès (v. 1063)",
      "labelEn": "La reine Udayamati et le maître architecte sthapati inspectant les tailleurs de grès (v. 1063)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-03-mecenat-hydraulique-reine-udayamati.jpg",
      "r2Url": "media/sujets/EP-02/EP02-03-mecenat-hydraulique-reine-udayamati.jpg",
      "code": "03 · Mécénat hydraulique",
      "fileName": "EP02-03-mecenat-hydraulique-reine-udayamati.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "Mécénat hydraulique de la reine Udayamati",
      "labelEn": "Mécénat hydraulique de la reine Udayamati"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-04-coupe-souterraine-descente-nappe.jpg",
      "r2Url": "media/sujets/EP-02/EP02-04-coupe-souterraine-descente-nappe.jpg",
      "code": "04 · Coupe souterraine",
      "fileName": "EP02-04-coupe-souterraine-descente-nappe.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Coupe souterraine de la descente vers la nappe",
      "labelEn": "Coupe souterraine de la descente vers la nappe"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-05-coupe-architecturale-perspective-puits-d.jpg",
      "r2Url": "media/sujets/EP-02/EP02-05-coupe-architecturale-perspective-puits-d.jpg",
      "code": "05 · Coupe architectura.",
      "fileName": "EP02-05-coupe-architecturale-perspective-puits-d.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Coupe architecturale en perspective du puits à degrés et du puits circulaire (30 m)",
      "labelEn": "Coupe architecturale en perspective du puits à degrés et du puits circulaire (30 m)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-06-sculpteurs-xie-siecle-taillant-reliefs-g.jpg",
      "r2Url": "media/sujets/EP-02/EP02-06-sculpteurs-xie-siecle-taillant-reliefs-g.jpg",
      "code": "06 · Sculpteurs du XIe",
      "fileName": "EP02-06-sculpteurs-xie-siecle-taillant-reliefs-g.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Sculpteurs du XIe siècle taillant les reliefs de grès au maillet de bois dur et ciseau forgé",
      "labelEn": "Sculpteurs du XIe siècle taillant les reliefs de grès au maillet de bois dur et ciseau forgé"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-07-charrette-zebus-rouleaux-bois-livrant-bl.jpg",
      "r2Url": "media/sujets/EP-02/EP02-07-charrette-zebus-rouleaux-bois-livrant-bl.jpg",
      "code": "07 · Charrette à zébus",
      "fileName": "EP02-07-charrette-zebus-rouleaux-bois-livrant-bl.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Charrette à zébus et rouleaux de bois livrant les blocs de grès sur le chantier de Patan",
      "labelEn": "Charrette à zébus et rouleaux de bois livrant les blocs de grès sur le chantier de Patan"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-08-sculpteurs-gujaratis-taillant-gres-maru.jpg",
      "r2Url": "media/sujets/EP-02/EP02-08-sculpteurs-gujaratis-taillant-gres-maru.jpg",
      "code": "08 · Sculpteurs gujarat.",
      "fileName": "EP02-08-sculpteurs-gujaratis-taillant-gres-maru.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Sculpteurs gujaratis taillant le grès Maru-Gurjara sur échafaudage ligaturé (v. 1070)",
      "labelEn": "Sculpteurs gujaratis taillant le grès Maru-Gurjara sur échafaudage ligaturé (v. 1070)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-09-chantier-tailleurs-gres-xie-siecle.jpg",
      "r2Url": "media/sujets/EP-02/EP02-09-chantier-tailleurs-gres-xie-siecle.jpg",
      "code": "09 · Chantier des taill.",
      "fileName": "EP02-09-chantier-tailleurs-gres-xie-siecle.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Chantier des tailleurs de grès au XIe siècle",
      "labelEn": "Chantier des tailleurs de grès au XIe siècle"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-10-mise-eau-septieme-palier-profond-rani.jpg",
      "r2Url": "media/sujets/EP-02/EP02-10-mise-eau-septieme-palier-profond-rani.jpg",
      "code": "10 · ★ Mise en eau",
      "fileName": "EP02-10-mise-eau-septieme-palier-profond-rani.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Mise en eau du septième palier profond de Rani-ki-Vav devant les puisatiers du XIe siècle",
      "labelEn": "Mise en eau du septième palier profond de Rani-ki-Vav devant les puisatiers du XIe siècle"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-11-corridor-degres-quatre-pavillons-colonne.jpg",
      "r2Url": "media/sujets/EP-02/EP02-11-corridor-degres-quatre-pavillons-colonne.jpg",
      "code": "11 · Corridor à degrés",
      "fileName": "EP02-11-corridor-degres-quatre-pavillons-colonne.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Corridor à degrés et quatre pavillons à colonnes à Patan (XIe s.)",
      "labelEn": "Corridor à degrés et quatre pavillons à colonnes à Patan (XIe s.)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-12-galerie-souterraine-sculptee-niches-vish.jpg",
      "r2Url": "media/sujets/EP-02/EP02-12-galerie-souterraine-sculptee-niches-vish.jpg",
      "code": "12 · Niches de Vishnou",
      "fileName": "EP02-12-galerie-souterraine-sculptee-niches-vish.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Galerie souterraine sculptée : niches de Vishnou et lampes à huile (XIe s.)",
      "labelEn": "Galerie souterraine sculptée : niches de Vishnou et lampes à huile (XIe s.)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-13-puisage-eau-jarres-terre-cuite-bassin.jpg",
      "r2Url": "media/sujets/EP-02/EP02-13-puisage-eau-jarres-terre-cuite-bassin.jpg",
      "code": "13 · Puisage de l'eau",
      "fileName": "EP02-13-puisage-eau-jarres-terre-cuite-bassin.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Puisage de l'eau en jarres de terre cuite au bassin inférieur à 23 m (XIe s.)",
      "labelEn": "Puisage de l'eau en jarres de terre cuite au bassin inférieur à 23 m (XIe s.)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-14-famille-gujarat-marches-fraiches-rani-ki.jpg",
      "r2Url": "media/sujets/EP-02/EP02-14-famille-gujarat-marches-fraiches-rani-ki.jpg",
      "code": "14 · Aîné, femme encein.",
      "fileName": "EP02-14-famille-gujarat-marches-fraiches-rani-ki.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Famille du Gujarat sur les marches fraîches de Rani-ki-Vav : aîné, femme enceinte, bébé et cruches (v. 1065)",
      "labelEn": "Famille du Gujarat sur les marches fraîches de Rani-ki-Vav : aîné, femme enceinte, bébé et cruches (v. 1065)"
    },
    {
      "driveId": "media/sujets/EP-02/EP02-15-puisage-quotidien-degres-xie-siecle.jpg",
      "r2Url": "media/sujets/EP-02/EP02-15-puisage-quotidien-degres-xie-siecle.jpg",
      "code": "15 · Puisage quotidien",
      "fileName": "EP02-15-puisage-quotidien-degres-xie-siecle.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Puisage quotidien sur les degrés au XIe siècle",
      "labelEn": "Puisage quotidien sur les degrés au XIe siècle"
    }
  ],
  "nan-madol": [
    {
      "driveId": "media/sujets/S-04/S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
      "r2Url": "media/sujets/S-04/S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
      "code": "01 · Nan Madol",
      "fileName": "S04-01-nan-madol-recif-epoque-saudeleur-v.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Nan Madol sur le récif à l'époque des Saudeleur (v. 1200–1500)",
      "labelEn": "Nan Madol sur le récif à l'époque des Saudeleur (v. 1200–1500)"
    },
    {
      "driveId": "media/sujets/S-04/S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
      "r2Url": "media/sujets/S-04/S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
      "code": "02 · Plateforme récifale",
      "fileName": "S04-02-plateforme-recifale-canaux-maree-pohnpei.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Plateforme récifale et canaux de marée à Pohnpei",
      "labelEn": "Plateforme récifale et canaux de marée à Pohnpei"
    },
    {
      "driveId": "media/sujets/S-04/S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
      "r2Url": "media/sujets/S-04/S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
      "code": "03 · Coupe d'un îlot",
      "fileName": "S04-03-coupe-ilot-artificiel-basalte-corail.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Coupe d'un îlot artificiel en basalte et corail",
      "labelEn": "Coupe d'un îlot artificiel en basalte et corail"
    },
    {
      "driveId": "media/sujets/S-04/S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
      "r2Url": "media/sujets/S-04/S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
      "code": "04 · Savoir-faire techn.",
      "fileName": "S04-04-nan-madol-savoir-faire-technique-outilla.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Nan Madol : Savoir-faire technique et outillage historique attesté",
      "labelEn": "Nan Madol : Savoir-faire technique et outillage historique attesté"
    },
    {
      "driveId": "media/sujets/S-04/S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
      "r2Url": "media/sujets/S-04/S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
      "code": "05 · Transport lagunair.",
      "fileName": "S04-05-transport-lagunaire-prisme-basalte-radea.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Transport lagunaire d'un prisme de basalte sur radeau à marée haute à Pohnpei",
      "labelEn": "Transport lagunaire d'un prisme de basalte sur radeau à marée haute à Pohnpei"
    },
    {
      "driveId": "media/sujets/S-04/S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
      "r2Url": "media/sujets/S-04/S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
      "code": "06 · ★ Îlots de basalte,",
      "fileName": "S04-06-vue-aerienne-cite-lacustre-vivante-nan.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Vue aérienne de la cité lacustre vivante de Nan Madol : îlots de basalte, maisons à toits de pandanus et canaux (XIIIe s.)",
      "labelEn": "Vue aérienne de la cité lacustre vivante de Nan Madol : îlots de basalte, maisons à toits de pandanus et canaux (XIIIe s.)"
    },
    {
      "driveId": "media/sujets/S-04/S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
      "r2Url": "media/sujets/S-04/S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
      "code": "07 · Vue aérienne",
      "fileName": "S04-07-vue-aerienne-ilots-artificiels-basalte-c.jpg",
      "featured": false,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Vue aérienne des îlots artificiels en basalte et des canaux de marée à Nan Madol (XIIIe s.)",
      "labelEn": "Vue aérienne des îlots artificiels en basalte et des canaux de marée à Nan Madol (XIIIe s.)"
    },
    {
      "driveId": "media/sujets/S-04/S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
      "r2Url": "media/sujets/S-04/S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
      "code": "08 · Canal lagunaire",
      "fileName": "S04-08-canal-lagunaire-murailles-prismes-basalt.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Canal lagunaire et murailles de prismes de basalte à Nan Madol (XIIIe–XVe s.)",
      "labelEn": "Canal lagunaire et murailles de prismes de basalte à Nan Madol (XIIIe–XVe s.)"
    },
    {
      "driveId": "media/sujets/S-04/S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
      "r2Url": "media/sujets/S-04/S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
      "code": "09 · Aîné tressant",
      "fileName": "S04-09-vie-familiale-nan-madol-saudeleur-aine.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Vie familiale à Nan Madol sous les Saudeleur : aîné tressant le sennit, mère, bébé et enfants",
      "labelEn": "Vie familiale à Nan Madol sous les Saudeleur : aîné tressant le sennit, mère, bébé et enfants"
    },
    {
      "driveId": "media/sujets/S-04/S04-10-nan-madol-implantation-geographique-reli.jpg",
      "r2Url": "media/sujets/S-04/S04-10-nan-madol-implantation-geographique-reli.jpg",
      "code": "10 · Implantation géogr.",
      "fileName": "S04-10-nan-madol-implantation-geographique-reli.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Nan Madol : Implantation géographique, relief naturel et environnement d'époque",
      "labelEn": "Nan Madol : Implantation géographique, relief naturel et environnement d'époque"
    },
    {
      "driveId": "media/sujets/S-04/S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
      "r2Url": "media/sujets/S-04/S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
      "code": "11 · Dignitaires Saudel.",
      "fileName": "S04-11-dignitaires-saudeleur-enceinte-nan-douwa.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Dignitaires Saudeleur dans l'enceinte de Nan Douwas et porteurs d'offrandes sur le canal",
      "labelEn": "Dignitaires Saudeleur dans l'enceinte de Nan Douwas et porteurs d'offrandes sur le canal"
    },
    {
      "driveId": "media/sujets/S-04/S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
      "r2Url": "media/sujets/S-04/S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
      "code": "12 · Reconstitution doc.",
      "fileName": "S04-12-nan-madol-reconstitution-documentaire-fi.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Nan Madol : Reconstitution documentaire fidèle aux sources archéologiques",
      "labelEn": "Nan Madol : Reconstitution documentaire fidèle aux sources archéologiques"
    },
    {
      "driveId": "media/sujets/S-04/S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
      "r2Url": "media/sujets/S-04/S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
      "code": "13 · Cour cérémonielle.",
      "fileName": "S04-13-cour-ceremonielle-saudeleur-abri-feuille.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Cour cérémonielle Saudeleur sous abri en feuilles de pandanus et préparation du sakau",
      "labelEn": "Cour cérémonielle Saudeleur sous abri en feuilles de pandanus et préparation du sakau"
    },
    {
      "driveId": "media/sujets/S-04/S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
      "r2Url": "media/sujets/S-04/S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
      "code": "14 · Pose en assises",
      "fileName": "S04-14-pose-assises-croisees-colonnes-basalte-r.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Pose en assises croisées des colonnes de basalte et remplissage de corail concassé",
      "labelEn": "Pose en assises croisées des colonnes de basalte et remplissage de corail concassé"
    },
    {
      "driveId": "media/sujets/S-04/S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
      "r2Url": "media/sujets/S-04/S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
      "code": "15 · Enceinte royale",
      "fileName": "S04-15-enceinte-royale-nan-douwas-orgues-basalt.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Enceinte royale de Nan Douwas en orgues basaltiques empilées à sec (XIVe s.)",
      "labelEn": "Enceinte royale de Nan Douwas en orgues basaltiques empilées à sec (XIVe s.)"
    },
    {
      "driveId": "media/sujets/S-04/S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
      "r2Url": "media/sujets/S-04/S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
      "code": "16 · Relevé archéologiq.",
      "fileName": "S04-16-releve-archeologique-paul-hambruch-ses-g.jpg",
      "featured": false,
      "stage": "6 - Archives & Heritage",
      "pixelType": "Archive >100 ans",
      "labelFr": "Relevé archéologique de Paul Hambruch et de ses guides pohnpéiens à Nan Madol (1910)",
      "labelEn": "Relevé archéologique de Paul Hambruch et de ses guides pohnpéiens à Nan Madol (1910)"
    },
    {
      "driveId": "media/sujets/S-04/S04-17-releve-archeologique-historique-paul-ham.jpg",
      "r2Url": "media/sujets/S-04/S04-17-releve-archeologique-historique-paul-ham.jpg",
      "code": "17 · Relevé archéologiq.",
      "fileName": "S04-17-releve-archeologique-historique-paul-ham.jpg",
      "featured": false,
      "stage": "6 - Archives & Heritage",
      "pixelType": "Archive >100 ans",
      "labelFr": "Relevé archéologique historique de Paul Hambruch (1910)",
      "labelEn": "Relevé archéologique historique de Paul Hambruch (1910)"
    }
  ],
  "skara-brae": [
    {
      "driveId": "media/sujets/S-14/S14-01-skara-brae-lac-v-31002500-av.jpg",
      "r2Url": "media/sujets/S-14/S14-01-skara-brae-lac-v-31002500-av.jpg",
      "code": "01 · Skara Brae",
      "fileName": "S14-01-skara-brae-lac-v-31002500-av.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Skara Brae près du lac (v. 3100–2500 av. n. è.)",
      "labelEn": "Skara Brae près du lac (v. 3100–2500 av. n. è.)"
    },
    {
      "driveId": "media/sujets/S-14/S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
      "r2Url": "media/sujets/S-14/S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
      "code": "02 · Carte ancienne",
      "fileName": "S14-02-carte-ancienne-orcades-joan-blaeu-1654.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Archive >100 ans",
      "labelFr": "Carte ancienne des Orcades (Joan Blaeu, 1654)",
      "labelEn": "Carte ancienne des Orcades (Joan Blaeu, 1654)"
    },
    {
      "driveId": "media/sujets/S-14/S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
      "r2Url": "media/sujets/S-14/S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
      "code": "03 · Traîneau de bois",
      "fileName": "S14-03-traineau-bois-flotte-portage-lauzes-plat.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Reconstitution HD",
      "labelFr": "Traîneau de bois flotté et portage de lauzes plates sur la dune côtière de la baie de Skaill",
      "labelEn": "Traîneau de bois flotté et portage de lauzes plates sur la dune côtière de la baie de Skaill"
    },
    {
      "driveId": "media/sujets/S-14/S14-04-littoral-baie-skaill-orcades.jpg",
      "r2Url": "media/sujets/S-14/S14-04-littoral-baie-skaill-orcades.jpg",
      "code": "04 · Littoral",
      "fileName": "S14-04-littoral-baie-skaill-orcades.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Reconstitution HD",
      "labelFr": "Le littoral de la baie de Skaill aux Orcades",
      "labelEn": "Le littoral de la baie de Skaill aux Orcades"
    },
    {
      "driveId": "media/sujets/S-14/S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
      "r2Url": "media/sujets/S-14/S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
      "code": "05 · Une pièce, trois",
      "fileName": "S14-05-piece-trois-usages-mobilier-pierre-neoli.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Schema/Carte 2D",
      "labelFr": "Une pièce, trois usages : mobilier de pierre néolithique",
      "labelEn": "Une pièce, trois usages : mobilier de pierre néolithique"
    },
    {
      "driveId": "media/sujets/S-14/S14-06-skara-brae-savoir-faire-technique-outill.jpg",
      "r2Url": "media/sujets/S-14/S14-06-skara-brae-savoir-faire-technique-outill.jpg",
      "code": "06 · Savoir-faire techn.",
      "fileName": "S14-06-skara-brae-savoir-faire-technique-outill.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Skara Brae : Savoir-faire technique et outillage historique attesté",
      "labelEn": "Skara Brae : Savoir-faire technique et outillage historique attesté"
    },
    {
      "driveId": "media/sujets/S-14/S14-07-outillage-neolithique-orcades-pics-bois.jpg",
      "r2Url": "media/sujets/S-14/S14-07-outillage-neolithique-orcades-pics-bois.jpg",
      "code": "07 · Pics en bois",
      "fileName": "S14-07-outillage-neolithique-orcades-pics-bois.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Outillage néolithique des Orcades : pics en bois de cerf, grattoirs de silex, os de baleine et poterie",
      "labelEn": "Outillage néolithique des Orcades : pics en bois de cerf, grattoirs de silex, os de baleine et poterie"
    },
    {
      "driveId": "media/sujets/S-14/S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
      "r2Url": "media/sujets/S-14/S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
      "code": "08 · ★ Aîné, mère encei.",
      "fileName": "S14-08-interieur-habite-skara-brae-autour-foyer.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)",
      "labelEn": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)"
    },
    {
      "driveId": "media/sujets/S-14/S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "r2Url": "media/sujets/S-14/S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "code": "09 · Vie matérielle, ge.",
      "fileName": "S14-09-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
      "labelEn": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
    },
    {
      "driveId": "media/sujets/S-14/S14-10-skara-brae-reconstitution-documentaire-f.jpg",
      "r2Url": "media/sujets/S-14/S14-10-skara-brae-reconstitution-documentaire-f.jpg",
      "code": "10 · Reconstitution doc.",
      "fileName": "S14-10-skara-brae-reconstitution-documentaire-f.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Skara Brae : Reconstitution documentaire fidèle aux sources archéologiques",
      "labelEn": "Skara Brae : Reconstitution documentaire fidèle aux sources archéologiques"
    },
    {
      "driveId": "media/sujets/S-14/S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "r2Url": "media/sujets/S-14/S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "code": "11 · Le passage couvert",
      "fileName": "S14-11-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique",
      "labelEn": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique"
    },
    {
      "driveId": "media/sujets/S-14/S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
      "r2Url": "media/sujets/S-14/S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
      "code": "12 · Foyer central",
      "fileName": "S14-12-foyer-central-tourbe-dressoir-lits-coffr.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Foyer central de tourbe, dressoir et lits-coffres en dalles de pierre à Skara Brae (v. 2900 av. n. è.)",
      "labelEn": "Foyer central de tourbe, dressoir et lits-coffres en dalles de pierre à Skara Brae (v. 2900 av. n. è.)"
    },
    {
      "driveId": "media/sujets/S-14/S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
      "r2Url": "media/sujets/S-14/S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
      "code": "13 · Collecte des patel.",
      "fileName": "S14-13-collecte-patelles-poissons-bois-flotte-m.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Collecte des patelles, poissons et bois flotté à marée basse par les anciens et enfants de Skara Brae",
      "labelEn": "Collecte des patelles, poissons et bois flotté à marée basse par les anciens et enfants de Skara Brae"
    },
    {
      "driveId": "media/sujets/S-14/S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "r2Url": "media/sujets/S-14/S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "code": "14 · Vie matérielle, ge.",
      "fileName": "S14-14-skara-brae-vie-materielle-gestes-quotidi.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
      "labelEn": "Skara Brae : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
    },
    {
      "driveId": "media/sujets/S-14/S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
      "r2Url": "media/sujets/S-14/S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
      "code": "15 · Aîné, mère enceint.",
      "fileName": "S14-15-interieur-habite-skara-brae-autour-foyer.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)",
      "labelEn": "Intérieur habité de Skara Brae autour du foyer de tourbe : aîné, mère enceinte, bébé et enfant (v. 2900 av. n. è.)"
    },
    {
      "driveId": "media/sujets/S-14/S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "r2Url": "media/sujets/S-14/S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "code": "16 · Le passage couvert",
      "fileName": "S14-16-hauteur-yeux-passage-couvert-dalles-prot.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique",
      "labelEn": "À hauteur d'yeux dans le passage couvert en dalles protégeant le village du vent subarctique"
    },
    {
      "driveId": "media/sujets/S-14/S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
      "r2Url": "media/sujets/S-14/S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
      "code": "17 · William Watt",
      "fileName": "S14-17-lendemain-grande-tempete-hiver-1850-will.jpg",
      "featured": false,
      "stage": "6 - Archives & Heritage",
      "pixelType": "Reconstitution HD",
      "labelFr": "Au lendemain de la grande tempête de l'hiver 1850 : William Watt et les habitants devant la dune ouverte",
      "labelEn": "Au lendemain de la grande tempête de l'hiver 1850 : William Watt et les habitants devant la dune ouverte"
    }
  ],
  "villa-deste": [
    {
      "driveId": "media/sujets/EP-01/EP01-01-carte-ancienne-italie-ortelius-1579.jpg",
      "r2Url": "media/sujets/EP-01/EP01-01-carte-ancienne-italie-ortelius-1579.jpg",
      "code": "01 · Carte ancienne d'I.",
      "fileName": "EP01-01-carte-ancienne-italie-ortelius-1579.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Archive >100 ans",
      "labelFr": "Carte ancienne d'Italie (Ortelius, 1579)",
      "labelEn": "Carte ancienne d'Italie (Ortelius, 1579)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-02-aniene-amont-juste-avant-saut-chutes.jpg",
      "r2Url": "media/sujets/EP-01/EP01-02-aniene-amont-juste-avant-saut-chutes.jpg",
      "code": "02 · Aniene en amont",
      "fileName": "EP01-02-aniene-amont-juste-avant-saut-chutes.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Reconstitution HD",
      "labelFr": "L'Aniene en amont juste avant le saut des chutes (v. 1550)",
      "labelEn": "L'Aniene en amont juste avant le saut des chutes (v. 1550)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-03-valle-gaudente-tivoli-avant-jardins-v.jpg",
      "r2Url": "media/sujets/EP-01/EP01-03-valle-gaudente-tivoli-avant-jardins-v.jpg",
      "code": "03 · Valle Gaudente",
      "fileName": "EP01-03-valle-gaudente-tivoli-avant-jardins-v.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Reconstitution HD",
      "labelFr": "La Valle Gaudente à Tivoli avant les jardins (v. 1550)",
      "labelEn": "La Valle Gaudente à Tivoli avant les jardins (v. 1550)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-04-versant-escarpe-tivoli-avant-jardins.jpg",
      "r2Url": "media/sujets/EP-01/EP01-04-versant-escarpe-tivoli-avant-jardins.jpg",
      "code": "04 · Versant escarpé",
      "fileName": "EP01-04-versant-escarpe-tivoli-avant-jardins.jpg",
      "featured": false,
      "stage": "1 - Carte & Site au depart",
      "pixelType": "Reconstitution HD",
      "labelFr": "Le versant escarpé de Tivoli avant les jardins",
      "labelEn": "Le versant escarpé de Tivoli avant les jardins"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-05-cardinal-face-relief-abrupt-1550.jpg",
      "r2Url": "media/sujets/EP-01/EP01-05-cardinal-face-relief-abrupt-1550.jpg",
      "code": "05 · Cardinal face",
      "fileName": "EP01-05-cardinal-face-relief-abrupt-1550.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "Le Cardinal face au relief abrupt (1550)",
      "labelEn": "Le Cardinal face au relief abrupt (1550)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-06-pirro-ligorio-architecte-hydraulicien.jpg",
      "r2Url": "media/sujets/EP-01/EP01-06-pirro-ligorio-architecte-hydraulicien.jpg",
      "code": "06 · Pirro Ligorio, arc.",
      "fileName": "EP01-06-pirro-ligorio-architecte-hydraulicien.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "Pirro Ligorio, architecte hydraulicien",
      "labelEn": "Pirro Ligorio, architecte hydraulicien"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-07-medaille-hippolyte-ii-este-1538.jpg",
      "r2Url": "media/sujets/EP-01/EP01-07-medaille-hippolyte-ii-este-1538.jpg",
      "code": "07 · Médaille d'Hippoly.",
      "fileName": "EP01-07-medaille-hippolyte-ii-este-1538.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Archive >100 ans",
      "labelFr": "Médaille d'Hippolyte II d'Este (1538)",
      "labelEn": "Médaille d'Hippolyte II d'Este (1538)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-08-terrassiers-sabins-visite-pirro-ligorio.jpg",
      "r2Url": "media/sujets/EP-01/EP01-08-terrassiers-sabins-visite-pirro-ligorio.jpg",
      "code": "08 · Terrassiers sabins",
      "fileName": "EP01-08-terrassiers-sabins-visite-pirro-ligorio.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Terrassiers sabins et visite de Pirro Ligorio sur les terrasses en chantier (v. 1565)",
      "labelEn": "Terrassiers sabins et visite de Pirro Ligorio sur les terrasses en chantier (v. 1565)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-09-pose-mascarons-allee-cent-fontaines-prem.jpg",
      "r2Url": "media/sujets/EP-01/EP01-09-pose-mascarons-allee-cent-fontaines-prem.jpg",
      "code": "09 · ★ Pose des mascaro.",
      "fileName": "EP01-09-pose-mascarons-allee-cent-fontaines-prem.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Pose des mascarons de l'Allée des Cent Fontaines et premier essai des jets (1569)",
      "labelEn": "Pose des mascarons de l'Allée des Cent Fontaines et premier essai des jets (1569)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-10-allee-cent-fontaines-renaissance.jpg",
      "r2Url": "media/sujets/EP-01/EP01-10-allee-cent-fontaines-renaissance.jpg",
      "code": "10 · Allée des Cent",
      "fileName": "EP01-10-allee-cent-fontaines-renaissance.jpg",
      "featured": false,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "L'Allée des Cent Fontaines à la Renaissance",
      "labelEn": "L'Allée des Cent Fontaines à la Renaissance"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-11-grands-jets-alimentes-seule-gravite.jpg",
      "r2Url": "media/sujets/EP-01/EP01-11-grands-jets-alimentes-seule-gravite.jpg",
      "code": "11 · Grands jets alimen.",
      "fileName": "EP01-11-grands-jets-alimentes-seule-gravite.jpg",
      "featured": false,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les grands jets alimentés par seule gravité",
      "labelEn": "Les grands jets alimentés par seule gravité"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-12-gravure-jardins-etienne-duperac-1573.jpg",
      "r2Url": "media/sujets/EP-01/EP01-12-gravure-jardins-etienne-duperac-1573.jpg",
      "code": "12 · Gravure des jardins",
      "fileName": "EP01-12-gravure-jardins-etienne-duperac-1573.jpg",
      "featured": false,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Archive >100 ans",
      "labelFr": "Gravure des jardins d'Étienne Dupérac (1573)",
      "labelEn": "Gravure des jardins d'Étienne Dupérac (1573)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-13-terrassement-valle-gaudente-ouvriers-sab.jpg",
      "r2Url": "media/sujets/EP-01/EP01-13-terrassement-valle-gaudente-ouvriers-sab.jpg",
      "code": "13 · Terrassement",
      "fileName": "EP01-13-terrassement-valle-gaudente-ouvriers-sab.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Terrassement de la Valle Gaudente par les ouvriers sabins (1563)",
      "labelEn": "Terrassement de la Valle Gaudente par les ouvriers sabins (1563)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-14-percement-tunnel-souterrain-600-m-tivoli.jpg",
      "r2Url": "media/sujets/EP-01/EP01-14-percement-tunnel-souterrain-600-m-tivoli.jpg",
      "code": "14 · Percement du tunnel",
      "fileName": "EP01-14-percement-tunnel-souterrain-600-m-tivoli.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Percement du tunnel souterrain de 600 m sous Tivoli et contrôle au fil à plomb (1564)",
      "labelEn": "Percement du tunnel souterrain de 600 m sous Tivoli et contrôle au fil à plomb (1564)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-15-pose-conduites-hydrauliques-terre-cuite.jpg",
      "r2Url": "media/sujets/EP-01/EP01-15-pose-conduites-hydrauliques-terre-cuite.jpg",
      "code": "15 · Pose des conduites",
      "fileName": "EP01-15-pose-conduites-hydrauliques-terre-cuite.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Pose des conduites hydrauliques en terre cuite et plomb sous Ligorio et Galvani (1565)",
      "labelEn": "Pose des conduites hydrauliques en terre cuite et plomb sous Ligorio et Galvani (1565)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-16-grue-bois-cage-ecureuil-taille-blocs.jpg",
      "r2Url": "media/sujets/EP-01/EP01-16-grue-bois-cage-ecureuil-taille-blocs.jpg",
      "code": "16 · Grue en bois",
      "fileName": "EP01-16-grue-bois-cage-ecureuil-taille-blocs.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Grue en bois à cage d'écureuil et taille des blocs de travertin (1567)",
      "labelEn": "Grue en bois à cage d'écureuil et taille des blocs de travertin (1567)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-17-port-fluvial-ponte-lucano-aniene-metiers.jpg",
      "r2Url": "media/sujets/EP-01/EP01-17-port-fluvial-ponte-lucano-aniene-metiers.jpg",
      "code": "17 · Port fluvial",
      "fileName": "EP01-17-port-fluvial-ponte-lucano-aniene-metiers.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Port fluvial de Ponte Lucano sur l'Aniene et métiers des barques (v. 1555)",
      "labelEn": "Port fluvial de Ponte Lucano sur l'Aniene et métiers des barques (v. 1555)"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-18-promenade-cour-long-bassins.jpg",
      "r2Url": "media/sujets/EP-01/EP01-18-promenade-cour-long-bassins.jpg",
      "code": "18 · Promenade de cour",
      "fileName": "EP01-18-promenade-cour-long-bassins.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Promenade de cour le long des bassins",
      "labelEn": "Promenade de cour le long des bassins"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-19-atelier-teinturiers-alimente-eau.jpg",
      "r2Url": "media/sujets/EP-01/EP01-19-atelier-teinturiers-alimente-eau.jpg",
      "code": "19 · Atelier des teintu.",
      "fileName": "EP01-19-atelier-teinturiers-alimente-eau.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Atelier des teinturiers alimenté par l'eau",
      "labelEn": "Atelier des teinturiers alimenté par l'eau"
    },
    {
      "driveId": "media/sujets/EP-01/EP01-20-michel-montaigne-tivoli-1581.jpg",
      "r2Url": "media/sujets/EP-01/EP01-20-michel-montaigne-tivoli-1581.jpg",
      "code": "20 · Michel de Montaigne",
      "fileName": "EP01-20-michel-montaigne-tivoli-1581.jpg",
      "featured": false,
      "stage": "6 - Archives & Heritage",
      "pixelType": "Reconstitution HD",
      "labelFr": "Michel de Montaigne à Tivoli (1581)",
      "labelEn": "Michel de Montaigne à Tivoli (1581)"
    }
  ],
  "ani": [
    {
      "driveId": "media/sujets/S-03/S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
      "r2Url": "media/sujets/S-03/S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
      "code": "01 · Architecte Trdat",
      "fileName": "S03-01-architecte-trdat-tailleurs-armeniens-ele.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "L'architecte Trdat et les tailleurs arméniens élevant les piliers fasciculés et arcs brisés de la cathédrale d'Ani (1001)",
      "labelEn": "L'architecte Trdat et les tailleurs arméniens élevant les piliers fasciculés et arcs brisés de la cathédrale d'Ani (1001)"
    },
    {
      "driveId": "media/sujets/S-03/S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
      "r2Url": "media/sujets/S-03/S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
      "code": "02 · Ruines d'Ani",
      "fileName": "S03-02-ruines-ani-savoir-faire-technique-outill.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Savoir-faire technique et outillage historique attesté",
      "labelEn": "Les Ruines d'Ani : Savoir-faire technique et outillage historique attesté"
    },
    {
      "driveId": "media/sujets/S-03/S03-03-ruines-ani-implantation-geographique-rel.jpg",
      "r2Url": "media/sujets/S-03/S03-03-ruines-ani-implantation-geographique-rel.jpg",
      "code": "03 · ★ Ruines d'Ani",
      "fileName": "S03-03-ruines-ani-implantation-geographique-rel.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Implantation géographique, relief naturel et environnement d'époque",
      "labelEn": "Les Ruines d'Ani : Implantation géographique, relief naturel et environnement d'époque"
    },
    {
      "driveId": "media/sujets/S-03/S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
      "r2Url": "media/sujets/S-03/S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
      "code": "04 · Ruines d'Ani",
      "fileName": "S03-04-ruines-ani-reconstitution-documentaire-f.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques",
      "labelEn": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques"
    },
    {
      "driveId": "media/sujets/S-03/S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
      "r2Url": "media/sujets/S-03/S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
      "code": "05 · Marchands de soie",
      "fileName": "S03-05-marchands-soie-persans-armeniens-voute-c.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Marchands de soie persans et arméniens sous la voûte d'un caravansérail d'Ani face aux porteurs et muletiers",
      "labelEn": "Marchands de soie persans et arméniens sous la voûte d'un caravansérail d'Ani face aux porteurs et muletiers"
    },
    {
      "driveId": "media/sujets/S-03/S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
      "r2Url": "media/sujets/S-03/S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
      "code": "06 · Grand-mère teignant",
      "fileName": "S03-06-famille-tisserands-ani-grand-mere-teigna.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Famille de tisserands d'Ani : grand-mère teignant la laine à la garance rouge, mère au métier vertical et enfants",
      "labelEn": "Famille de tisserands d'Ani : grand-mère teignant la laine à la garance rouge, mère au métier vertical et enfants"
    },
    {
      "driveId": "media/sujets/S-03/S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "r2Url": "media/sujets/S-03/S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "code": "07 · Ruines d'Ani",
      "fileName": "S03-07-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
      "labelEn": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
    },
    {
      "driveId": "media/sujets/S-03/S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
      "r2Url": "media/sujets/S-03/S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
      "code": "08 · Pressoir à huile",
      "fileName": "S03-08-galeries-souterraines-creusees-tuf-ani-p.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Galeries souterraines creusées dans le tuf sous Ani : pressoir à huile de lin, jarres à grain et citernes fraîches",
      "labelEn": "Galeries souterraines creusées dans le tuf sous Ani : pressoir à huile de lin, jarres à grain et citernes fraîches"
    },
    {
      "driveId": "media/sujets/S-03/S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "r2Url": "media/sujets/S-03/S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "code": "09 · Ruines d'Ani",
      "fileName": "S03-09-ruines-ani-vie-materielle-gestes-quotidi.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque",
      "labelEn": "Les Ruines d'Ani : Vie matérielle, gestes quotidiens et architecture habitée à l'époque"
    },
    {
      "driveId": "media/sujets/S-03/S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
      "r2Url": "media/sujets/S-03/S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
      "code": "10 · Ruines d'Ani",
      "fileName": "S03-10-ruines-ani-reconstitution-documentaire-f.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques",
      "labelEn": "Les Ruines d'Ani : Reconstitution documentaire fidèle aux sources archéologiques"
    }
  ],
  "cahokia": [
    {
      "driveId": "media/sujets/S-05/S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
      "r2Url": "media/sujets/S-05/S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
      "code": "01 · À l'aube",
      "fileName": "S05-01-aube-equinoxe-astronomes-cahokia-alignan.jpg",
      "featured": false,
      "stage": "2 - Personnages & Visionnaires",
      "pixelType": "Reconstitution HD",
      "labelFr": "À l'aube de l'équinoxe : les astronomes de Cahokia alignant le soleil levant depuis le cercle de cèdres de Woodhenge",
      "labelEn": "À l'aube de l'équinoxe : les astronomes de Cahokia alignant le soleil levant depuis le cercle de cèdres de Woodhenge"
    },
    {
      "driveId": "media/sujets/S-05/S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
      "r2Url": "media/sujets/S-05/S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
      "code": "02 · Tertres de Cahokia",
      "fileName": "S05-02-tertres-cahokia-savoir-faire-technique-o.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté",
      "labelEn": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté"
    },
    {
      "driveId": "media/sujets/S-05/S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
      "r2Url": "media/sujets/S-05/S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
      "code": "03 · Bâtisseurs de Caho.",
      "fileName": "S05-03-batisseurs-cahokia-tassant-paniers-osier.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Bâtisseurs de Cahokia tassant en paniers d'osier les couches alternées de sable drainant et d'argile sur Monks Mound (v. 1120)",
      "labelEn": "Bâtisseurs de Cahokia tassant en paniers d'osier les couches alternées de sable drainant et d'argile sur Monks Mound (v. 1120)"
    },
    {
      "driveId": "media/sujets/S-05/S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
      "r2Url": "media/sujets/S-05/S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
      "code": "04 · Tertres de Cahokia",
      "fileName": "S05-04-tertres-cahokia-artisans-batisseurs-uvre.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés",
      "labelEn": "Les Tertres de Cahokia : Artisans et bâtisseurs à l'œuvre avec les matériaux et outils attestés"
    },
    {
      "driveId": "media/sujets/S-05/S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
      "r2Url": "media/sujets/S-05/S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
      "code": "05 · Tertres de Cahokia",
      "fileName": "S05-05-tertres-cahokia-transport-materiaux-voie.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Transport des matériaux et voies d'acheminement traditionnelles",
      "labelEn": "Les Tertres de Cahokia : Transport des matériaux et voies d'acheminement traditionnelles"
    },
    {
      "driveId": "media/sujets/S-05/S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
      "r2Url": "media/sujets/S-05/S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
      "code": "06 · Tertres de Cahokia",
      "fileName": "S05-06-tertres-cahokia-savoir-faire-technique-o.jpg",
      "featured": false,
      "stage": "3 - Construction & Ingenierie",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté",
      "labelEn": "Les Tertres de Cahokia : Savoir-faire technique et outillage historique attesté"
    },
    {
      "driveId": "media/sujets/S-05/S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
      "r2Url": "media/sujets/S-05/S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
      "code": "07 · ★ Dignitaires",
      "fileName": "S05-07-rassemblement-grand-plaza-nivelee-cahoki.jpg",
      "featured": true,
      "stage": "4 - Resultat final acheve",
      "pixelType": "Reconstitution HD",
      "labelFr": "Rassemblement sur la Grand Plaza nivelée de Cahokia : dignitaires sur la terrasse haute et joueurs de disque en pierre chunkey",
      "labelEn": "Rassemblement sur la Grand Plaza nivelée de Cahokia : dignitaires sur la terrasse haute et joueurs de disque en pierre chunkey"
    },
    {
      "driveId": "media/sujets/S-05/S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
      "r2Url": "media/sujets/S-05/S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
      "code": "08 · Foyer domestique",
      "fileName": "S05-08-foyer-domestique-cahokia-mouture-mais-ni.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Foyer domestique à Cahokia : mouture du maïs nixtamalisé, courges rôties, graines de tournesol et poisson-chat fumé",
      "labelEn": "Foyer domestique à Cahokia : mouture du maïs nixtamalisé, courges rôties, graines de tournesol et poisson-chat fumé"
    },
    {
      "driveId": "media/sujets/S-05/S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
      "r2Url": "media/sujets/S-05/S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
      "code": "09 · Tertres de Cahokia",
      "fileName": "S05-09-tertres-cahokia-vie-familiale-intergener.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Vie familiale intergénérationnelle dans le cadre authentique d'époque",
      "labelEn": "Les Tertres de Cahokia : Vie familiale intergénérationnelle dans le cadre authentique d'époque"
    },
    {
      "driveId": "media/sujets/S-05/S05-10-tertres-cahokia-reconstitution-documenta.jpg",
      "r2Url": "media/sujets/S-05/S05-10-tertres-cahokia-reconstitution-documenta.jpg",
      "code": "10 · Tertres de Cahokia",
      "fileName": "S05-10-tertres-cahokia-reconstitution-documenta.jpg",
      "featured": false,
      "stage": "5 - Vie quotidienne sur place",
      "pixelType": "Reconstitution HD",
      "labelFr": "Les Tertres de Cahokia : Reconstitution documentaire fidèle aux sources archéologiques",
      "labelEn": "Les Tertres de Cahokia : Reconstitution documentaire fidèle aux sources archéologiques"
    }
  ]
};
const AFFILIATE_BY_PLACE = {
  "villa-deste": {
    "code": "episode-001",
    "subject": "Villa d’Este (Tivoli, 1581)",
    "book": "Michel de Montaigne — Journal de voyage en Italie (Folio / Livre de Poche)",
    "atlas": "Italian Renaissance Gardens / Villas & Gardens of Rome (Taschen / Thames & Hudson)",
    "model": "LEGO Architecture 21062 — Fontaine de Trevi (Rome, maçonnerie et eau)",
    "pack": "Pack Explorateur #01 « Maîtres de l'Eau » : Cahier coupe hydraulique + Sticker Sceau Cardinal d'Este + Poster Carte Italie 1579 (300 DPI)",
    "url": "https://www.lego.com/en-ca/product/trevi-fountain-21062"
  },
  "rani-ki-vav": {
    "code": "episode-002",
    "subject": "Rani-ki-Vav (Patan, XIe s.)",
    "book": "Morna Livingston — Steps to Water: The Ancient Stepwells of India (Princeton Architectural Press)",
    "atlas": "Victoria Lautman — The Vanishing Stepwells of India (Merrell, grand format photo)",
    "model": "Ugears / ROKR — Mécanisme élévateur à engrenages bois & Architecture d'Asie",
    "pack": "Pack Explorateur #01 « Maîtres de l'Eau » : Schéma 7 niveaux à légender + Sticker Sceau Patan + Carte Gujarat 1896",
    "url": "https://whc.unesco.org/en/list/922/"
  },
  "nan-madol": {
    "code": "episode-003",
    "subject": "Nan Madol (Micronésie, XIIe–XVe s.)",
    "book": "David Childress / Athens — Nan Madol & Archéologie du Pacifique (ouvrages académiques vulgarisés)",
    "atlas": "DK — History Year by Year / L'Histoire du monde jour après jour (Atlas familial illustré)",
    "model": "Ugears — Globus mécanique 3D en bois à rotation (exploration Pacifique)",
    "pack": "Pack Explorateur #02 « Îles & Pierres Géantes » : Plan des canaux 1910 + Sticker Colonne de Basalte + Défi empilement croisé à la maison",
    "url": "https://ugearsmodels.com/products/globus"
  },
  "skara-brae": {
    "code": "episode-004",
    "subject": "Skara Brae (Orcades, 3000 av. n. è.)",
    "book": "Vere Gordon Childe / Historic Scotland — Skara Brae Official Guidebook & Neolithic Orkney",
    "atlas": "DK Eyewitness / Gallimard Jeunesse — Les Premiers Hommes / Stone Age",
    "model": "Kit archéologie & maquette pierre jeunesse (National Geographic STEM / Thames & Kosmos)",
    "pack": "Pack Explorateur #03 « Foyer Néolithique » : Plan de maison à découper + Sticker Boussole des Orcades + Poster Carte Blaeu 1654",
    "url": "https://www.historicenvironment.scot/visit/all/skara-brae/history-and-stories/"
  }
};

let directoryScope = 'all87'; // 'globe' | 'all87'
let directorySearchQuery = '';

(function applyBanqueBridge() {
  // 1. Alignement des 6 escales d'origine + ajout des vraies photos Drive studio et liens Affiliation
  const origThemeFix = {
    'villa-deste': 'prowess',
    'skara-brae': 'civilizations',
    'rani-ki-vav': 'prowess',
    'nan-madol': 'civilizations',
    'ani': 'civilizations',
    'cahokia': 'civilizations'
  };
  const origSubjCode = {
    'villa-deste': 'EP-01',
    'skara-brae': 'S-14',
    'rani-ki-vav': 'EP-02',
    'nan-madol': 'S-04',
    'ani': 'S-03',
    'cahokia': 'S-05'
  };

  PLACES.forEach(p => {
    if (origThemeFix[p.id]) p.themeKey = origThemeFix[p.id];
    if (origSubjCode[p.id]) p.subjectCode = origSubjCode[p.id];
    if (EXTRA_SHOTS[p.id] && EXTRA_SHOTS[p.id].length > 0) {
      const existingIds = new Set((p.shots || []).map(s => s.driveId));
      p.shots = p.shots || [];
      EXTRA_SHOTS[p.id].forEach(s => {
        if (!existingIds.has(s.driveId)) {
          p.shots.push(s);
          existingIds.add(s.driveId);
        }
      });
    }
    const aff = AFFILIATE_BY_PLACE[p.id];
    if (aff) {
      ['fr', 'en'].forEach(lg => {
        p[lg].resources = p[lg].resources || [];
        if (aff.book) {
          p[lg].resources.unshift({
            type: lg === 'fr' ? 'Ouvrage de référence' : 'Reference Book',
            title: aff.book,
            note: aff.pack || '',
            url: aff.url || ''
          });
        }
        if (aff.model) {
          p[lg].resources.push({
            type: lg === 'fr' ? 'Maquette & Atelier' : 'Scale Model & Kit',
            title: aff.model,
            note: aff.atlas || '',
            url: aff.url || ''
          });
        }
      });
    }
  });

  // 2. Ajout des nouvelles escales illustrees de la Banque de sujets sur la Sphere 3D
  const existingPlaceIds = new Set(PLACES.map(p => p.id));
  EXTRA_PLACES.forEach(ep => {
    if (!existingPlaceIds.has(ep.id)) {
      PLACES.push(ep);
      existingPlaceIds.add(ep.id);
    }
  });

  // 3. Mise a jour des 7 collections officielles et de l'amplitude chronologique
  const themesFr = {
    all: "Tout l'Atlas",
    civilizations: 'Cités & Civilisations',
    prowess: 'Grandes Prouesses',
    daily: 'Vie & Métiers',
    resources: 'Ressources & Routes',
    forgotten: 'Lieux Oubliés',
    myths: 'Mythes & Sanctuaires',
    turning: 'Grands Tournants'
  };
  const themesEn = {
    all: 'Full Atlas',
    civilizations: 'Ancient Cities',
    prowess: 'Engineering Feats',
    daily: 'Daily Life & Crafts',
    resources: 'Resources & Routes',
    forgotten: 'Forgotten Places',
    myths: 'Myths & Sanctuaries',
    turning: 'Turning Points'
  };
  if (typeof UI_STRINGS !== 'undefined') {
    UI_STRINGS.fr.themes = themesFr;
    UI_STRINGS.en.themes = themesEn;
    UI_STRINGS.fr.eras.renaissance = 'Temps Modernes (XVIe–XIXe s.)';
    UI_STRINGS.en.eras.renaissance = 'Early Modern (16th–19th C.)';
    UI_STRINGS.fr.tabSheet = 'Fiche PDF & Boutique';
    UI_STRINGS.en.tabSheet = '1-Page PDF & Picks';
    UI_STRINGS.fr.dirKicker = 'Banque Officielle du Studio · ' + BANQUE_SUJETS.length + ' Sujets & Votes (♥)';
    UI_STRINGS.en.dirKicker = 'Official Studio Subject Bank · ' + BANQUE_SUJETS.length + ' Subjects & Votes (♥)';
    UI_STRINGS.fr.dirTitle = "L'Atlas & Toute la Banque de Sujets";
    UI_STRINGS.en.dirTitle = 'The Atlas & Complete Subject Bank';
  }
})();

// 4. Filtres 7 Collections Officielles + Epoques
renderFilterPills = window.renderFilterPills = function renderFilterPillsBanque() {
  const eraMeta = {
    all: { roman: 'I – III', spanFr: '3180 av. J.-C. – XIXe s.', spanEn: '3180 BCE – 19th C.' },
    neolithic: { roman: lang === 'fr' ? 'ÈRE I' : 'ERA I', spanFr: 'Néolithique – Antiquité', spanEn: 'Neolithic – Antiquity' },
    medieval: { roman: lang === 'fr' ? 'ÈRE II' : 'ERA II', spanFr: 'Xe – XVe siècle', spanEn: '10th – 15th Century' },
    renaissance: { roman: lang === 'fr' ? 'ÈRE III' : 'ERA III', spanFr: 'XVIe – XIXe siècle', spanEn: '16th – 19th Century' }
  };
  const eraBar = document.getElementById('eraPillsBar');
  if (eraBar) {
    const eras = UI_STRINGS[lang].eras;
    eraBar.innerHTML = ['all', 'neolithic', 'medieval', 'renaissance'].map(k => {
      const active = activeEra === k;
      const m = eraMeta[k];
      const count = k === 'all' ? PLACES.length : PLACES.filter(p => p.eraKey === k).length;
      const countLabel = lang === 'fr' ? `${count} escale${count > 1 ? 's' : ''}` : `${count} stop${count > 1 ? 's' : ''}`;
      return `<button type="button" onclick="filterByEra('${k}')" class="text-left px-4 py-3.5 flex flex-col justify-between gap-1 ${active ? 'era-glass-card-active' : 'era-glass-card'}">
        <div class="flex items-center justify-between text-[9.5px] font-engraved uppercase tracking-[0.2em] w-full">
          <span class="text-[#dfc17b] font-bold">${m.roman}</span>
          <span class="px-2 py-0.5 rounded-xs ${active ? 'bg-[#8b261d] text-[#fbf4e4]' : 'bg-white/10 text-[#d8cbb5]'}">${countLabel}</span>
        </div>
        <h3 class="font-engraved font-bold text-base text-[#fbf4e4] leading-snug mt-0.5">${eras[k]}</h3>
        <p class="font-editorial italic text-sm text-[#dfc17b]/90">${lang === 'fr' ? m.spanFr : m.spanEn}</p>
      </button>`;
    }).join('');
  }

  const colCards = {
    all: { fr: "Tout l'Atlas", en: 'Full Atlas', subFr: `${PLACES.length} sur sphère · ${BANQUE_SUJETS.length} banque`, subEn: `${PLACES.length} on globe · ${BANQUE_SUJETS.length} bank` },
    civilizations: { fr: 'Cités & Civilisations', en: 'Ancient Cities', subFr: 'Cités, canaux & foyers', subEn: 'Cities, canals & hearths' },
    prowess: { fr: 'Grandes Prouesses', en: 'Engineering Feats', subFr: 'Eau, pierre & gravité', subEn: 'Water, stone & gravity' },
    daily: { fr: 'Vie & Métiers', en: 'Daily Life & Crafts', subFr: 'Gestes, foyers & saisons', subEn: 'Hearths, crafts & seasons' },
    resources: { fr: 'Ressources & Routes', en: 'Resources & Routes', subFr: 'Sel, huile & océans', subEn: 'Salt, oil & oceans' },
    forgotten: { fr: 'Lieux Oubliés', en: 'Forgotten Places', subFr: 'Écueils, sable & mémoire', subEn: 'Islands, sand & memory' },
    myths: { fr: 'Mythes & Sanctuaires', en: 'Myths & Sanctuaries', subFr: 'Oracles & hauts lieux', subEn: 'Oracles & sacred sites' },
    turning: { fr: 'Grands Tournants', en: 'Turning Points', subFr: 'Sièges & révolutions', subEn: 'Sieges & revolutions' }
  };
  const order = ['all', 'civilizations', 'prowess', 'daily', 'resources', 'forgotten', 'myths', 'turning'];
  const colBar = document.getElementById('collectionPillsBar');
  if (colBar) {
    colBar.innerHTML = order.map(k => {
      const active = activeTheme === k;
      const c = colCards[k];
      return `<button type="button" onclick="filterByTheme('${k}')" class="text-left p-2 rounded-xs ${active ? 'col-tile-active' : 'col-tile'}">
        <div class="flex items-center justify-between gap-1">
          <span class="font-engraved font-bold text-[11px] text-[#fbf4e4] leading-tight truncate">${lang === 'fr' ? c.fr : c.en}</span>
          <span class="text-[8.5px] ${active ? 'text-[#dfc17b]' : 'text-[#dfc17b]/35'}">◆</span>
        </div>
        <p class="font-editorial italic text-[11px] text-[#cbbca4] truncate">${lang === 'fr' ? c.subFr : c.subEn}</p>
      </button>`;
    }).join('');
  }

  const dirPills = document.getElementById('banqueCollectionBar');
  if (dirPills) {
    dirPills.innerHTML = order.map(k => {
      const active = activeTheme === k;
      const c = colCards[k];
      const cnt = k === 'all'
        ? BANQUE_SUJETS.length
        : BANQUE_SUJETS.filter(s => s.themeKey === k).length;
      return `<button type="button" onclick="filterByTheme('${k}')" class="px-3 py-1.5 rounded-full text-xs font-engraved font-bold transition-all border ${
        active
          ? 'bg-[#8b261d] text-[#fbf4e4] border-[#dfc17b]'
          : 'bg-[#1c130d] text-[#d8cbb5] border-[#dfc17b]/30 hover:border-[#dfc17b]'
      }">${lang === 'fr' ? c.fr : c.en} <span class="opacity-80">(${cnt})</span></button>`;
    }).join('');
  }

  const stopsStrip = document.getElementById('globeCollectionStops');
  const stopsCount = document.getElementById('globeStopsCount');
  if (stopsStrip) {
    const visible = getFilteredPlaces();
    if (stopsCount) {
      stopsCount.textContent = lang === 'fr' ? `${visible.length} lieu${visible.length > 1 ? 'x' : ''}` : `${visible.length} place${visible.length > 1 ? 's' : ''}`;
    }
    stopsStrip.innerHTML = visible.map(p => {
      const isSel = p.id === selectedPlaceId;
      const data = p[lang];
      const hasPhoto = (customPlaceImages[p.id]) || (p.shots && p.shots.length > 0);
      const fallbackUrl = hasPhoto ? getArtisticSceneDataUrl(p.id) : '';
      const thumbSrc = customPlaceImages[p.id] ? customPlaceImages[p.id] : (hasPhoto ? getDriveThumbUrl(p.shots[0].driveId, 240) : '');
      const visualBox = hasPhoto
        ? `<img src="${thumbSrc}" onerror="this.src='${fallbackUrl}'" alt="${data.title}" class="w-11 h-11 rounded-xs object-cover shrink-0 border border-[#dfc17b]/35 bg-[#0c0806]" />`
        : `<div class="w-11 h-11 rounded-xs shrink-0 border border-[#dfc17b]/35 bg-gradient-to-br from-[#261910] to-[#0f0a06] flex items-center justify-center font-engraved font-bold text-[11px] text-[#dfc17b]">${p.code}</div>`;
      return `<div onclick="focusStopOnGlobe('${p.id}')" class="cursor-pointer p-2 rounded-xs flex items-center justify-between gap-2.5 ${isSel ? 'stop-row-active' : 'stop-row'}">
        <div class="flex items-center gap-2.5 min-w-0">
          ${visualBox}
          <div class="min-w-0">
            <div class="text-[9px] font-engraved uppercase tracking-[0.15em] text-[#dfc17b]">${p.code} · ${data.eraBadge}</div>
            <div class="font-display font-bold text-sm text-[#fbf4e4] truncate">${data.title}</div>
            <div class="font-editorial italic text-xs text-[#cbbca4] truncate">${data.location}</div>
          </div>
        </div>
        <button type="button" onclick="event.stopPropagation(); selectPlaceAndOpenManuscript('${p.id}')" class="shrink-0 px-2.5 py-1 rounded-xs bg-[#261910] hover:bg-[#8b261d] border border-[#dfc17b]/40 text-[10px] font-engraved uppercase tracking-wider text-[#fbf4e4] transition-colors">
          ${lang === 'fr' ? 'Lire ↓' : 'Read ↓'}
        </button>
      </div>`;
    }).join('');
  }
};

// 5. Fiche PDF 1-Page & Boutique Affiliee Cliquable
renderWorksheetAndLibrary = window.renderWorksheetAndLibrary = function renderWorksheetAndLibraryBanque(place) {
  const data = place[lang];
  const labelsList = document.getElementById('worksheetPreviewLabels');
  const promptsList = document.getElementById('worksheetPreviewPrompts');
  if (labelsList && data.worksheet) labelsList.innerHTML = data.worksheet.labels.map(l => `<li>• ${l}</li>`).join('');
  if (promptsList && data.worksheet) promptsList.innerHTML = data.worksheet.prompts.map((p, i) => `<li><strong>${i + 1}.</strong> ${p}</li>`).join('');

  const libContainer = document.getElementById('curatedResourcesList');
  if (libContainer && data.resources) {
    libContainer.innerHTML = data.resources.map(res => {
      const linkHtml = res.url
        ? `<a href="${res.url}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#8b2e24] hover:underline">${lang === 'fr' ? 'Découvrir ↗' : 'Explore ↗'}</a>`
        : `<span class="font-bold text-[#8b2e24]">${lang === 'fr' ? 'Sélection Studio' : 'Studio Pick'}</span>`;
      return `
        <div class="bg-[#eadec8]/75 border border-[#9e7330]/35 p-3.5 rounded-xl flex flex-col justify-between gap-2">
          <div>
            <span class="text-[9.5px] uppercase tracking-wider font-bold text-[#8b261d]">${res.type}</span>
            <h4 class="font-display font-bold text-sm sm:text-base text-[#1c1108] mt-0.5 leading-snug">${res.title}</h4>
            <p class="text-xs text-[#4a3725] mt-1 leading-relaxed">${res.note || ''}</p>
          </div>
          <div class="pt-2 border-t border-[#241b15]/15 flex items-center justify-between text-[11px] text-[#5c4e41]">
            <span>PLACE & ERA · ${place.subjectCode || place.code}</span>
            ${linkHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  const pTitle = document.getElementById('printTitle');
  if (pTitle && data.worksheet) {
    pTitle.textContent = `${place.code} · ${data.title}`;
    document.getElementById('printMeta').textContent = `${data.location} · ${data.era} · ${data.coordsText}`;
    document.getElementById('printQuestion').textContent = `« ${data.centralQuestion} »`;
    const printImg = document.getElementById('printImageSlot');
    if (printImg) {
      printImg.src = customPlaceImages[place.id]
        || (place.shots && place.shots[0] ? getDriveThumbUrl(place.shots[0].driveId, 900) : getArtisticSceneDataUrl(place.id));
    }
    document.getElementById('printCalloutLines').innerHTML = data.worksheet.labels.map(l => `<div>${l}</div>`).join('');
    document.getElementById('printGeoPrompt').innerHTML = `<div><strong>•</strong> ${data.worksheet.geoPrompt}</div><div style="margin-top:4px;">__________________________________________________________________________</div>`;
    document.getElementById('printPromptsSlot').innerHTML = data.worksheet.prompts.map((pr, idx) => `<div style="margin-bottom:6px;"><strong>${idx + 1}.</strong> ${pr}<br/><span style="color:#666;">__________________________________________________________________________</span></div>`).join('');
  }
};

// 6. Votes par coeurs sur les 87 sujets + Export Studio JSON (PIN 1581)
initHeartVotes = window.initHeartVotes = function initHeartVotesBanque() {
  try {
    const saved = localStorage.getItem('place_era_hearts_v4');
    if (saved) heartVotes = JSON.parse(saved);
  } catch (e) {}
  PLACES.forEach(p => {
    if (!heartVotes[p.id]) heartVotes[p.id] = { count: p.baseHearts || 45, voted: false };
  });
  BANQUE_SUJETS.forEach(s => {
    const key = s.linkedPlaceId || s.code;
    if (!heartVotes[key]) heartVotes[key] = { count: s.baseHearts || 18, voted: false };
  });
};

toggleHeartVote = window.toggleHeartVote = function toggleHeartVoteBanque(voteKey) {
  if (!heartVotes[voteKey]) heartVotes[voteKey] = { count: 18, voted: false };
  const entry = heartVotes[voteKey];
  entry.voted = !entry.voted;
  entry.count += entry.voted ? 1 : -1;
  try {
    localStorage.setItem('place_era_hearts_v4', JSON.stringify(heartVotes));
  } catch (e) {}
  updateDossierHeartUI();
  renderEditorialDirectory();
  if (isCreatorUnlocked) renderStudioHeartsRanking();
  const modalBtn = document.getElementById('banqueModalHeartBtn');
  if (modalBtn && modalBtn.dataset.voteKey === voteKey) {
    modalBtn.innerHTML = `${entry.voted ? '♥' : '♡'} ${lang === 'fr' ? 'Soutenir ce sujet' : 'Support this topic'} (${entry.count})`;
  }
};

renderStudioHeartsRanking = window.renderStudioHeartsRanking = function renderStudioHeartsRankingBanque() {
  const box = document.getElementById('studioHeartsRanking');
  if (!box) return;
  const allItems = BANQUE_SUJETS.map(s => {
    const key = s.linkedPlaceId || s.code;
    const c = (heartVotes[key] && heartVotes[key].count) || s.baseHearts || 18;
    return { code: s.code, title: s.title, count: c, open: !!s.linkedPlaceId };
  }).sort((a, b) => b.count - a.count);
  box.innerHTML = allItems.slice(0, 18).map((it, idx) =>
    `<div class="flex justify-between text-[#f4ebd9] gap-2"><span class="truncate">${idx + 1}. [${it.code}] ${it.title}${it.open ? ' ★' : ''}</span><span class="text-[#e5c17b] font-bold shrink-0">♥ ${it.count}</span></div>`
  ).join('');
};

exportStudioOrderJSON = window.exportStudioOrderJSON = function exportStudioOrderJSONBanque() {
  const ranking = BANQUE_SUJETS.map(s => {
    const key = s.linkedPlaceId || s.code;
    return {
      id_banque: s.code,
      place_id: s.linkedPlaceId || null,
      titre: s.title,
      collection: s.collection,
      lieu_epoque: s.eraPlace,
      manuscrit_actif: !!s.linkedPlaceId,
      coeurs_public: (heartVotes[key] && heartVotes[key].count) || s.baseHearts || 18
    };
  }).sort((a, b) => b.coeurs_public - a.coeurs_public);
  const payload = {
    studio: 'PLACE & ERA · Banque de sujets connectée (87 sujets)',
    date_sync_tableau: BANQUE_META.syncedAt,
    date_export: new Date().toISOString(),
    priorite_votes_public: ranking
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `place-era-banque-votes-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Classement complet des 87 sujets exporté en JSON.');
};

// 7. Repertoire complet : Chroniques du Globe (16) + Toute la Banque de sujets (87)
window.setDirectoryScope = function setDirectoryScope(scope) {
  directoryScope = scope;
  const bGlobe = document.getElementById('scopeBtnGlobe');
  const bAll = document.getElementById('scopeBtnAll87');
  if (bGlobe && bAll) {
    bGlobe.className = scope === 'globe'
      ? 'px-4 py-2 rounded-full text-xs font-engraved font-bold bg-[#dfc17b] text-[#140d08]'
      : 'px-4 py-2 rounded-full text-xs font-engraved font-bold text-[#f7efe0] hover:text-[#dfc17b]';
    bAll.className = scope === 'all87'
      ? 'px-4 py-2 rounded-full text-xs font-engraved font-bold bg-[#dfc17b] text-[#140d08]'
      : 'px-4 py-2 rounded-full text-xs font-engraved font-bold text-[#f7efe0] hover:text-[#dfc17b]';
  }
  renderEditorialDirectory();
};

window.handleDirectoryFilterSearch = function handleDirectoryFilterSearch(val) {
  directorySearchQuery = (val || '').trim();
  renderEditorialDirectory();
};

window.openBanqueSubjectModal = function openBanqueSubjectModal(code) {
  const s = BANQUE_SUJETS.find(x => x.code === code);
  if (!s) return;
  if (s.linkedPlaceId) {
    selectPlaceAndOpenManuscript(s.linkedPlaceId);
    return;
  }
  const modal = document.getElementById('banquePreviewModal');
  if (!modal) return;
  const voteKey = s.code;
  const hv = heartVotes[voteKey] || { count: s.baseHearts || 18, voted: false };
  document.getElementById('bmCodeCol').textContent = `${s.code} · ${s.collection}`;
  document.getElementById('bmTitle').textContent = s.title;
  let galBox = document.getElementById('bmGallerySlot');
  if (!galBox) {
    galBox = document.createElement('div');
    galBox.id = 'bmGallerySlot';
    const qBox = document.getElementById('bmQuestion')?.parentElement;
    if (qBox && qBox.parentElement) qBox.parentElement.insertBefore(galBox, qBox);
  }
  if (s.shots && s.shots.length > 0) {
    window._renderBmShot = function(idx) {
      const sh = s.shots[idx] || s.shots[0];
      const mainImg = document.getElementById('bmMainPhoto');
      const capEl = document.getElementById('bmMainCap');
      if (mainImg) { mainImg.src = getDriveThumbUrl(sh.driveId, 1200); mainImg.onerror = function(){ this.onerror=null; this.src=`https://drive.google.com/thumbnail?id=${sh.driveId}&sz=w1200`; }; }
      if (capEl) capEl.textContent = `${idx + 1}/${s.shots.length} · ${sh.labelFr || s.title}`;
    };
    const sh0 = s.shots[0];
    const thumbs = s.shots.map((sh, i) => `<button type="button" onclick="window._renderBmShot(${i})" class="shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 border-[#a67c37]/50 hover:border-[#8b261d] focus:border-[#8b261d]"><img src="${getDriveThumbUrl(sh.driveId, 240)}" onerror="this.onerror=null;this.src='https://drive.google.com/thumbnail?id=${sh.driveId}&sz=w240'" class="w-full h-full object-cover" alt="F${i+1}"></button>`).join('');
    galBox.className = 'space-y-2';
    galBox.innerHTML = `<div class="relative rounded-xl overflow-hidden bg-[#16110d] border border-[#a67c37]/50 h-56 sm:h-64"><img id="bmMainPhoto" src="${getDriveThumbUrl(sh0.driveId, 1200)}" onerror="this.onerror=null;this.src='https://drive.google.com/thumbnail?id=${sh0.driveId}&sz=w1200'" class="w-full h-full object-cover" alt="${s.title}"><div id="bmMainCap" class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#16110d]/95 via-[#16110d]/60 to-transparent px-3 py-2 text-[11px] text-[#fbf4e4] font-medium truncate">1/${s.shots.length} · ${sh0.labelFr || s.title}</div></div><div class="flex gap-1.5 overflow-x-auto pb-1">${thumbs}</div>`;
  } else {
    galBox.className = 'hidden';
    galBox.innerHTML = '';
  }
  document.getElementById('bmLoc').textContent = `${s.site || s.eraPlace} (${s.eraPlace})`;
  document.getElementById('bmQuestion').textContent = `« ${s.question} »`;
  document.getElementById('bmApproach').textContent = s.approach || '';
  document.getElementById('bmMap').textContent = s.mapPlan || 'Repérage cartographique en préparation au studio.';
  document.getElementById('bmHowTo').textContent = s.howTo || 'Coupe explicative en préparation.';
  const hBtn = document.getElementById('banqueModalHeartBtn');
  hBtn.dataset.voteKey = voteKey;
  hBtn.onclick = () => toggleHeartVote(voteKey);
  hBtn.innerHTML = `${hv.voted ? '♥' : '♡'} ${lang === 'fr' ? 'Voter pour produire cet épisode' : 'Vote to produce this episode'} (${hv.count})`;
  modal.classList.remove('hidden');
};

window.closeBanqueSubjectModal = function closeBanqueSubjectModal() {
  const modal = document.getElementById('banquePreviewModal');
  if (modal) modal.classList.add('hidden');
};

renderEditorialDirectory = window.renderEditorialDirectory = function renderEditorialDirectoryBanque() {
  const grid = document.getElementById('editorialDirectoryGrid');
  if (!grid) return;
  const qNorm = normalizeStr(directorySearchQuery);

  const countSpan = document.getElementById('banqueVisibleCount');

  if (directoryScope === 'globe') {
    const list = getFilteredPlaces().filter(p => {
      if (!qNorm) return true;
      return normalizeStr([p.code, p.subjectCode, p.fr.title, p.en.title, p.fr.location, p.keywords].join(' ')).includes(qNorm);
    });
    if (countSpan) countSpan.textContent = `${list.length} / ${PLACES.length}`;
    grid.innerHTML = list.map(p => renderPlaceDirectoryCard(p)).join('');
    return;
  }

  // Mode complet : les escales ouvertes du Globe + tous les autres sujets des 87 de la Banque
  const openMap = new Map();
  PLACES.forEach(p => {
    if (p.subjectCode) openMap.set(p.subjectCode, p);
  });

  const cardsHtml = [];
  // D'abord Villa d'Este et Rani-ki-Vav s'ils matchent le filtre
  ['villa-deste', 'rani-ki-vav'].forEach(pid => {
    const p = PLACES.find(x => x.id === pid);
    if (!p) return;
    if (activeTheme !== 'all' && p.themeKey !== activeTheme) return;
    if (qNorm && !normalizeStr([p.code, p.fr.title, p.en.title, p.fr.location, p.keywords].join(' ')).includes(qNorm)) return;
    cardsHtml.push(renderPlaceDirectoryCard(p));
  });

  BANQUE_SUJETS.forEach(s => {
    if (activeTheme !== 'all' && s.themeKey !== activeTheme) return;
    if (qNorm) {
      const hay = normalizeStr([s.code, s.title, s.collection, s.question, s.eraPlace, s.site, s.howTo].join(' '));
      if (!hay.includes(qNorm)) return;
    }
    const linked = s.linkedPlaceId ? PLACES.find(x => x.id === s.linkedPlaceId) : null;
    if (linked) {
      cardsHtml.push(renderPlaceDirectoryCard(linked));
    } else {
      const hv = heartVotes[s.code] || { count: s.baseHearts || 18, voted: false };
      const hasSPhoto = s.shots && s.shots.length > 0;
      const sThumb = hasSPhoto ? getDriveThumbUrl(s.shots[0].driveId, 700) : '';
      const sHero = hasSPhoto ? `<div onclick="openBanqueSubjectModal('${s.code}')" class="cursor-pointer relative h-44 bg-[#16110d] overflow-hidden"><img src="${sThumb}" onerror="this.onerror=null;this.src='https://drive.google.com/thumbnail?id=${s.shots[0].driveId}&sz=w700'" alt="${s.title}" class="w-full h-full object-cover hover:scale-105 transition-transform"><div class="absolute inset-0 bg-gradient-to-t from-[#16110d]/85 via-transparent to-transparent"></div><span class="absolute top-3 right-3 bg-[#23170e]/90 border border-[#dfc17b]/50 text-[#dfc17b] px-2.5 py-0.5 rounded-full text-[9.5px] font-engraved font-bold uppercase tracking-wider">${s.shots.length} ${lang === 'fr' ? 'visuels HD' : 'HD visuals'}</span></div>` : '';
      cardsHtml.push(`
        <article class="bg-[#fbf7ef] border border-[#9e7330]/35 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
          <div>${sHero}<div onclick="openBanqueSubjectModal('${s.code}')" class="cursor-pointer p-5 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-[#23170e] text-[#dfc17b] text-[10px] font-engraved font-bold uppercase tracking-wider">${s.code}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#eadec8] border border-[#9e7330]/40 text-[#5c4e41] text-[10px] font-bold uppercase tracking-wider">${lang === 'fr' ? 'En préparation' : 'In Studio Queue'}</span>
            </div>
            <div class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${s.collection}</div>
            <h3 class="font-engraved font-bold text-lg text-[#1c1108] leading-snug">${s.title}</h3>
            <p class="text-xs text-[#5c4e41] font-medium">${s.site || s.eraPlace}</p>
            <p class="font-editorial italic text-base text-[#2e241d] line-clamp-3 leading-snug pt-1">« ${s.question} »</p>
          </div></div>
          <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
            <button onclick="openBanqueSubjectModal('${s.code}')" class="text-xs font-bold text-[#23170e] hover:text-[#8b2e24] transition-colors">
              ${lang === 'fr' ? 'Voir la fiche studio →' : 'View Studio Brief →'}
            </button>
            <button onclick="toggleHeartVote('${s.code}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
              hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
            }">
              <span>${hv.voted ? '♥' : '♡'}</span><span>${hv.count}</span>
            </button>
          </div>
        </article>
      `);
    }
  });

  if (countSpan) countSpan.textContent = `${cardsHtml.length} ${lang === 'fr' ? 'sujets affichés' : 'topics shown'}`;
  grid.innerHTML = cardsHtml.join('');
};

function renderPlaceDirectoryCard(p) {
  const data = p[lang];
  const hv = heartVotes[p.id] || { count: p.baseHearts, voted: false };
  const fallbackUrl = customPlaceImages[p.id] || getArtisticSceneDataUrl(p.id);
  const thumbSrc = customPlaceImages[p.id]
    ? customPlaceImages[p.id]
    : (p.shots && p.shots[0] ? getDriveThumbUrl(p.shots[0].driveId, 700) : fallbackUrl);
  return `
    <article class="bg-[#fbf7ef] border-2 border-[#a67c37]/60 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
      <div>
        <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer relative h-44 bg-[#16110d] overflow-hidden">
          <img src="${thumbSrc}" alt="${data.title}" onerror="this.src='${fallbackUrl}'" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#16110d]/90 via-transparent to-transparent"></div>
          <span class="absolute top-3 left-3 bg-[#16110d]/90 border border-[#cfa458]/50 text-[#e5c17b] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
            ${p.code} · ${data.eraBadge}
          </span>
          <span class="absolute top-3 right-3 bg-[#8b261d] text-[#fbf4e4] px-2.5 py-0.5 rounded-full text-[9.5px] font-engraved font-bold uppercase tracking-wider">
            ${lang === 'fr' ? 'Manuscrit Complet' : 'Full Manuscript'}
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5 text-[#fbf7ef]">
            <h3 class="font-engraved font-bold text-lg leading-tight">${data.title}</h3>
            <p class="text-[11px] text-[#e6dac6]/90">${data.location}</p>
          </div>
        </div>
        <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer p-4 space-y-1.5">
          <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${data.collection}</span>
          <p class="font-editorial italic text-base text-[#2e241d] line-clamp-2 leading-snug">« ${data.centralQuestion} »</p>
        </div>
      </div>
      <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
        <button onclick="selectPlaceAndOpenManuscript('${p.id}')" class="text-xs font-bold text-[#8b2e24] hover:text-[#241b15] transition-colors">
          ${lang === 'fr' ? 'Ouvrir le manuscrit →' : 'Open Manuscript →'}
        </button>
        <button onclick="toggleHeartVote('${p.id}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
          hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
        }">
          <span>${hv.voted ? '♥' : '♡'}</span><span>${hv.count}</span>
        </button>
      </div>
    </article>
  `;
}

// 8. Recherche hero elargie aux 87 sujets de la Banque
const _origExecSearch = window.executeBestMatchSearch;
executeBestMatchSearch = window.executeBestMatchSearch = function executeBestMatchSearchBanque() {
  const val = (document.getElementById('questionSearchInput').value || '').trim();
  if (!val) return;
  const q = normalizeStr(val);
  const globeHit = PLACES.find(p => normalizeStr([p.keywords, p.fr.title, p.en.title, p.fr.location].join(' ')).includes(q));
  if (globeHit) {
    selectPlaceAndOpenManuscript(globeHit.id);
    return;
  }
  const bankHit = BANQUE_SUJETS.find(s => normalizeStr([s.code, s.title, s.question, s.site, s.eraPlace].join(' ')).includes(q));
  if (bankHit) {
    openBanqueSubjectModal(bankHit.code);
    return;
  }
  if (_origExecSearch) _origExecSearch();
};

// 9. Anti-chevauchement automatique des etiquettes sur le Globe 3D
const _origRenderAtlasMap = renderAtlasMap;
renderAtlasMap = window.renderAtlasMap = function renderAtlasMapClean() {
  _origRenderAtlasMap();
  const svg = document.getElementById('atlasSvg');
  if (!svg || !svg.querySelectorAll) return;
  const pins = Array.from(svg.querySelectorAll('g.cursor-pointer'));
  const placed = [];
  pins.forEach(pin => {
    const tr = pin.getAttribute('transform') || '';
    const m = tr.match(/translate\(([-0-9.]+),\s*([-0-9.]+)\)/);
    if (!m) return;
    const x = parseFloat(m[1]), y = parseFloat(m[2]);
    const labelG = pin.querySelector('g');
    if (!labelG) return;
    let dy = -14;
    for (const prev of placed) {
      if (Math.abs(prev.x - x) < 92 && Math.abs((prev.y + prev.dy) - (y + dy)) < 19) {
        dy = prev.dy < 0 ? 22 : -32;
      }
    }
    labelG.setAttribute('transform', `translate(0, ${dy})`);
    placed.push({ x, y, dy });
  });
};

/* === PATCH_LOCAL_HD_GALLERIES_V2 === */
window.getDriveDirectUrl = function(driveId, width = 1400) {
  if (!driveId) return '';
  if (/^(media\/|https?:\/\/|\/|data:)/i.test(String(driveId))) return String(driveId);
  return `https://lh3.googleusercontent.com/d/${driveId}=w${width}`;
};
window.getDriveThumbUrl = function(driveId, width = 1400) {
  if (!driveId) return '';
  if (/^(media\/|https?:\/\/|\/|data:)/i.test(String(driveId))) return String(driveId);
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w${width}`;
};

window.getFeaturedShotIndex = function(item) {
  const shots = (item && item.shots) || [];
  if (!shots.length) return 0;
  const idx = shots.findIndex(s => s && s.featured);
  return idx >= 0 ? idx : 0;
};

window.getFeaturedShot = function(item) {
  const shots = (item && item.shots) || [];
  if (!shots.length) return null;
  return shots[window.getFeaturedShotIndex(item)] || shots[0];
};

function getPlaceNumericOrder(p) {
  const m = String((p && p.code) || '').match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 999;
}

function getSubjectNumericOrder(s) {
  const m = String((s && s.code) || '').match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 999;
}

PLACES.forEach(p => {
  if (typeof EXTRA_SHOTS !== 'undefined' && EXTRA_SHOTS[p.id] && EXTRA_SHOTS[p.id].length > 0) {
    p.shots = EXTRA_SHOTS[p.id].slice();
  }
});
PLACES.sort((a, b) => getPlaceNumericOrder(a) - getPlaceNumericOrder(b));

const _baseSelectPlace = window.selectPlace || selectPlace;
selectPlace = window.selectPlace = function selectPlaceFeatured(placeId, triggerFlyTo = true) {
  _baseSelectPlace(placeId, triggerFlyTo);
  const p = PLACES.find(x => x.id === placeId);
  if (p && p.shots && p.shots.length > 0) {
    activeShotIndex = window.getFeaturedShotIndex(p);
    renderStoryMedia(p);
  }
};

renderPlaceDirectoryCard = window.renderPlaceDirectoryCard = function renderPlaceDirectoryCardFeatured(p) {
  const data = p[lang];
  const hv = heartVotes[p.id] || { count: p.baseHearts, voted: false };
  const fallbackUrl = customPlaceImages[p.id] || getArtisticSceneDataUrl(p.id);
  const feat = window.getFeaturedShot(p);
  const thumbSrc = customPlaceImages[p.id]
    ? customPlaceImages[p.id]
    : (feat ? getDriveThumbUrl(feat.driveId, 700) : fallbackUrl);
  return `
    <article class="bg-[#fbf7ef] border-2 border-[#a67c37]/60 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
      <div>
        <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer relative h-44 bg-[#16110d] overflow-hidden">
          <img src="${thumbSrc}" alt="${data.title}" onerror="this.src='${fallbackUrl}'" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#16110d]/90 via-transparent to-transparent"></div>
          <span class="absolute top-3 left-3 bg-[#16110d]/90 border border-[#cfa458]/50 text-[#e5c17b] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
            ${p.code} \u00b7 ${data.eraBadge}
          </span>
          <span class="absolute top-3 right-3 bg-[#8b261d] text-[#fbf4e4] px-2.5 py-0.5 rounded-full text-[9.5px] font-engraved font-bold uppercase tracking-wider">
            ${lang === 'fr' ? 'Manuscrit Complet' : 'Full Manuscript'}
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5 text-[#fbf7ef]">
            <h3 class="font-engraved font-bold text-lg leading-tight">${data.title}</h3>
            <p class="text-[11px] text-[#e6dac6]/90">${data.location}</p>
          </div>
        </div>
        <div onclick="selectPlaceAndOpenManuscript('${p.id}')" class="cursor-pointer p-4 space-y-1.5">
          <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${data.collection}</span>
          <p class="font-editorial italic text-base text-[#2e241d] line-clamp-2 leading-snug">\u00ab ${data.centralQuestion} \u00bb</p>
        </div>
      </div>
      <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
        <button onclick="selectPlaceAndOpenManuscript('${p.id}')" class="text-xs font-bold text-[#8b2e24] hover:text-[#241b15] transition-colors">
          ${lang === 'fr' ? 'Ouvrir le manuscrit \u2192' : 'Open Manuscript \u2192'}
        </button>
        <button onclick="toggleHeartVote('${p.id}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
          hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
        }">
          <span>${hv.voted ? '\u2665' : '\u2661'}</span><span>${hv.count}</span>
        </button>
      </div>
    </article>
  `;
};

const _prevRenderFilterPills = renderFilterPills;
renderFilterPills = window.renderFilterPills = function renderFilterPillsFeatured() {
  _prevRenderFilterPills();
  const stopsStrip = document.getElementById('globeCollectionStops');
  if (!stopsStrip) return;
  const visible = getFilteredPlaces().slice().sort((a, b) => getPlaceNumericOrder(a) - getPlaceNumericOrder(b));
  stopsStrip.innerHTML = visible.map(p => {
    const isSel = p.id === selectedPlaceId;
    const data = p[lang];
    const feat = window.getFeaturedShot(p);
    const hasPhoto = Boolean(customPlaceImages[p.id] || feat);
    const fallbackUrl = hasPhoto ? getArtisticSceneDataUrl(p.id) : '';
    const thumbSrc = customPlaceImages[p.id] ? customPlaceImages[p.id] : (feat ? getDriveThumbUrl(feat.driveId, 240) : '');
    const visualBox = hasPhoto
      ? `<img src="${thumbSrc}" onerror="this.src='${fallbackUrl}'" alt="${data.title}" class="w-11 h-11 rounded-xs object-cover shrink-0 border border-[#dfc17b]/35 bg-[#0c0806]" />`
      : `<div class="w-11 h-11 rounded-xs shrink-0 border border-[#dfc17b]/35 bg-gradient-to-br from-[#261910] to-[#0f0a06] flex items-center justify-center font-engraved font-bold text-[11px] text-[#dfc17b]">${p.code}</div>`;
    return `<div onclick="focusStopOnGlobe('${p.id}')" class="cursor-pointer p-2 rounded-xs flex items-center justify-between gap-2.5 ${isSel ? 'stop-row-active' : 'stop-row'}">
      <div class="flex items-center gap-2.5 min-w-0">
        ${visualBox}
        <div class="min-w-0">
          <div class="text-[9px] font-engraved uppercase tracking-[0.15em] text-[#dfc17b]">${p.code} \u00b7 ${data.eraBadge}</div>
          <div class="font-display font-bold text-sm text-[#fbf4e4] truncate">${data.title}</div>
          <div class="font-editorial italic text-xs text-[#cbbca4] truncate">${data.location}</div>
        </div>
      </div>
      <button type="button" onclick="event.stopPropagation(); selectPlaceAndOpenManuscript('${p.id}')" class="shrink-0 px-2.5 py-1 rounded-xs bg-[#261910] hover:bg-[#8b261d] border border-[#dfc17b]/40 text-[10px] font-engraved uppercase tracking-wider text-[#fbf4e4] transition-colors">
        ${lang === 'fr' ? 'Lire \u2193' : 'Read \u2193'}
      </button>
    </div>`;
  }).join('');
};

window._bmActiveShotIdx = 0;
window._bmCurrentShots = [];

window.setBanqueModalShot = function(idx) {
  const shots = window._bmCurrentShots || [];
  if (!shots.length) return;
  window._bmActiveShotIdx = ((idx % shots.length) + shots.length) % shots.length;
  const cur = shots[window._bmActiveShotIdx];
  const mainImg = document.getElementById('bmMainPhoto');
  const capEl = document.getElementById('bmPhotoCaption');
  const countEl = document.getElementById('bmPhotoCounter');
  if (mainImg) mainImg.src = getDriveDirectUrl(cur.driveId, 1200);
  if (capEl) capEl.textContent = `${cur.stage ? '[' + cur.stage + '] ' : ''}${(lang === 'fr' ? cur.labelFr : cur.labelEn) || ''}`;
  if (countEl) countEl.textContent = `${window._bmActiveShotIdx + 1} / ${shots.length}`;
  document.querySelectorAll('.bm-thumb-btn').forEach((btn, bIdx) => {
    btn.style.outline = bIdx === window._bmActiveShotIdx ? '2px solid #8b261d' : 'none';
    btn.style.opacity = bIdx === window._bmActiveShotIdx ? '1' : '0.68';
  });
};

window.openBanqueSubjectModal = function openBanqueSubjectModalHD(code) {
  const s = BANQUE_SUJETS.find(x => x.code === code);
  if (!s) return;
  if (s.linkedPlaceId) {
    selectPlaceAndOpenManuscript(s.linkedPlaceId);
    return;
  }
  const modal = document.getElementById('banquePreviewModal');
  if (!modal) return;
  const cardBox = modal.firstElementChild;
  if (cardBox) {
    cardBox.className = 'bg-[#fbf4e4] border-2 border-[#a67c37] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4 text-[#1c1108]';
  }
  const voteKey = s.code;
  const hv = heartVotes[voteKey] || { count: s.baseHearts || 18, voted: false };
  document.getElementById('bmCodeCol').textContent = `${s.code} \u00b7 ${s.collection}`;
  document.getElementById('bmTitle').textContent = s.title;
  document.getElementById('bmLoc').textContent = `${s.site || s.eraPlace} (${s.eraPlace})`;
  document.getElementById('bmQuestion').textContent = `\u00ab ${s.question} \u00bb`;
  document.getElementById('bmApproach').textContent = s.approach || '';
  document.getElementById('bmMap').textContent = s.mapPlan || 'Reperage cartographique en preparation au studio.';
  document.getElementById('bmHowTo').textContent = s.howTo || 'Coupe explicative en preparation.';

  let galBox = document.getElementById('bmGalleryBox');
  if (!galBox) {
    galBox = document.createElement('div');
    galBox.id = 'bmGalleryBox';
    const qBlock = document.getElementById('bmQuestion')?.parentElement;
    if (qBlock && qBlock.parentElement) {
      qBlock.parentElement.insertBefore(galBox, qBlock);
    }
  }
  const shots = s.shots || [];
  window._bmCurrentShots = shots;
  const startIdx = window.getFeaturedShotIndex(s);
  window._bmActiveShotIdx = startIdx;
  if (shots.length > 0) {
    const thumbsHtml = shots.map((sh, i) =>
      `<button type="button" onclick="setBanqueModalShot(${i})" title="${(sh.labelFr || '').replace(/"/g, '&quot;')}" class="bm-thumb-btn shrink-0 w-24 rounded-lg overflow-hidden border border-[#9e7330]/40 bg-[#eadec8] transition-all"><img src="${getDriveThumbUrl(sh.driveId, 240)}" alt="" class="w-full h-12 object-cover" /><div class="text-[9px] truncate px-1 py-0.5 font-bold text-[#23170e]">${sh.code || (i + 1)}</div></button>`
    ).join('');
    galBox.className = 'space-y-2';
    galBox.innerHTML = `
      <div class="relative rounded-xl overflow-hidden bg-[#16110d] border border-[#9e7330]/50 aspect-video">
        <img id="bmMainPhoto" src="${getDriveDirectUrl(shots[startIdx].driveId, 1200)}" alt="${s.title}" class="w-full h-full object-cover" />
        <button type="button" onclick="setBanqueModalShot(window._bmActiveShotIdx - 1)" class="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#16110d]/80 text-[#fbf4e4] hover:bg-[#8b261d] font-bold">\u2039</button>
        <button type="button" onclick="setBanqueModalShot(window._bmActiveShotIdx + 1)" class="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#16110d]/80 text-[#fbf4e4] hover:bg-[#8b261d] font-bold">\u203a</button>
        <span id="bmPhotoCounter" class="absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#16110d]/85 text-[#dfc17b] text-[11px] font-engraved font-bold">${startIdx + 1} / ${shots.length}</span>
      </div>
      <p id="bmPhotoCaption" class="text-xs italic text-[#4a3725]"></p>
      <div class="flex items-center gap-2 overflow-x-auto pb-1">${thumbsHtml}</div>
    `;
    window.setBanqueModalShot(startIdx);
  } else {
    galBox.className = 'hidden';
    galBox.innerHTML = '';
  }

  const hBtn = document.getElementById('banqueModalHeartBtn');
  hBtn.dataset.voteKey = voteKey;
  hBtn.onclick = () => toggleHeartVote(voteKey);
  hBtn.innerHTML = `${hv.voted ? '\u2665' : '\u2661'} ${lang === 'fr' ? 'Voter pour produire cet episode' : 'Vote to produce this episode'} (${hv.count})`;
  modal.classList.remove('hidden');
};

function renderIllustratedBanqueCard(s) {
  const hv = heartVotes[s.code] || { count: s.baseHearts || 18, voted: false };
  const shots = s.shots || [];
  if (!shots.length) {
    return `
      <article class="bg-[#fbf7ef] border border-[#9e7330]/35 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
        <div onclick="openBanqueSubjectModal('${s.code}')" class="cursor-pointer p-5 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-[#23170e] text-[#dfc17b] text-[10px] font-engraved font-bold uppercase tracking-wider">${s.code}</span>
            <span class="px-2.5 py-0.5 rounded-full bg-[#eadec8] border border-[#9e7330]/40 text-[#5c4e41] text-[10px] font-bold uppercase tracking-wider">${lang === 'fr' ? 'En preparation' : 'In Studio Queue'}</span>
          </div>
          <div class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${s.collection}</div>
          <h3 class="font-engraved font-bold text-lg text-[#1c1108] leading-snug">${s.title}</h3>
          <p class="text-xs text-[#5c4e41] font-medium">${s.site || s.eraPlace}</p>
          <p class="font-editorial italic text-base text-[#2e241d] line-clamp-3 leading-snug pt-1">\u00ab ${s.question} \u00bb</p>
        </div>
        <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
          <button onclick="openBanqueSubjectModal('${s.code}')" class="text-xs font-bold text-[#23170e] hover:text-[#8b2e24] transition-colors">
            ${lang === 'fr' ? 'Voir la fiche studio \u2192' : 'View Studio Brief \u2192'}
          </button>
          <button onclick="toggleHeartVote('${s.code}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
            hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
          }">
            <span>${hv.voted ? '\u2665' : '\u2661'}</span><span>${hv.count}</span>
          </button>
        </div>
      </article>
    `;
  }
  const feat = window.getFeaturedShot(s);
  const coverSrc = getDriveThumbUrl(feat.driveId, 700);
  return `
    <article class="bg-[#fbf7ef] border-2 border-[#a67c37]/55 hover:border-[#8b2e24] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl flex flex-col justify-between transition-all">
      <div>
        <div onclick="openBanqueSubjectModal('${s.code}')" class="cursor-pointer relative h-44 bg-[#16110d] overflow-hidden">
          <img src="${coverSrc}" alt="${s.title}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#16110d]/90 via-transparent to-transparent"></div>
          <span class="absolute top-3 left-3 bg-[#16110d]/90 border border-[#cfa458]/50 text-[#e5c17b] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
            ${s.code}
          </span>
          <span class="absolute top-3 right-3 bg-[#23170e]/90 border border-[#dfc17b]/45 text-[#dfc17b] px-2.5 py-0.5 rounded-full text-[9.5px] font-engraved font-bold uppercase tracking-wider">
            ${shots.length} ${lang === 'fr' ? 'Visuels HD' : 'HD Visuals'}
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5 text-[#fbf7ef]">
            <h3 class="font-engraved font-bold text-lg leading-tight">${s.title}</h3>
            <p class="text-[11px] text-[#e6dac6]/90 truncate">${s.site || s.eraPlace}</p>
          </div>
        </div>
        <div onclick="openBanqueSubjectModal('${s.code}')" class="cursor-pointer p-4 space-y-1.5">
          <span class="text-[10px] uppercase tracking-wider font-bold text-[#8b2e24]">${s.collection}</span>
          <p class="font-editorial italic text-base text-[#2e241d] line-clamp-2 leading-snug">\u00ab ${s.question} \u00bb</p>
        </div>
      </div>
      <div class="px-4 py-3 bg-[#eadec8]/65 border-t border-[#241b15]/10 flex items-center justify-between">
        <button onclick="openBanqueSubjectModal('${s.code}')" class="text-xs font-bold text-[#8b2e24] hover:text-[#241b15] transition-colors">
          ${lang === 'fr' ? `Explorer les ${shots.length} visuels \u2192` : `Explore ${shots.length} visuals \u2192`}
        </button>
        <button onclick="toggleHeartVote('${s.code}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8b2e24]/35 text-xs font-bold transition-all ${
          hv.voted ? 'bg-[#8b2e24] text-[#fbf7ef]' : 'bg-[#fbf7ef] text-[#8b2e24] hover:bg-[#8b2e24] hover:text-[#fbf7ef]'
        }">
          <span>${hv.voted ? '\u2665' : '\u2661'}</span><span>${hv.count}</span>
        </button>
      </div>
    </article>
  `;
}

renderEditorialDirectory = window.renderEditorialDirectory = function renderEditorialDirectoryOrdered() {
  const grid = document.getElementById('editorialDirectoryGrid');
  if (!grid) return;
  const qNorm = normalizeStr(directorySearchQuery);
  const countSpan = document.getElementById('banqueVisibleCount');
  const sortedPlaces = PLACES.slice().sort((a, b) => getPlaceNumericOrder(a) - getPlaceNumericOrder(b));

  if (directoryScope === 'globe') {
    const list = sortedPlaces.filter(p => {
      if (activeEra !== 'all' && p.eraKey !== activeEra) return false;
      if (activeTheme !== 'all' && p.themeKey !== activeTheme) return false;
      if (!qNorm) return true;
      return normalizeStr([p.code, p.subjectCode, p.fr.title, p.en.title, p.fr.location, p.keywords].join(' ')).includes(qNorm);
    });
    if (countSpan) countSpan.textContent = `${list.length} / ${PLACES.length}`;
    grid.innerHTML = list.map(p => renderPlaceDirectoryCard(p)).join('');
    return;
  }

  const cardsHtml = [];
  sortedPlaces.forEach(p => {
    if (activeTheme !== 'all' && p.themeKey !== activeTheme) return;
    if (qNorm && !normalizeStr([p.code, p.subjectCode, p.fr.title, p.en.title, p.fr.location, p.keywords].join(' ')).includes(qNorm)) return;
    cardsHtml.push(renderPlaceDirectoryCard(p));
  });

  const unlinkedBank = BANQUE_SUJETS.filter(s => {
    if (s.linkedPlaceId && PLACES.some(p => p.id === s.linkedPlaceId)) return false;
    if (activeTheme !== 'all' && s.themeKey !== activeTheme) return false;
    if (qNorm) {
      const hay = normalizeStr([s.code, s.title, s.collection, s.question, s.eraPlace, s.site, s.howTo].join(' '));
      if (!hay.includes(qNorm)) return false;
    }
    return true;
  });

  unlinkedBank
    .filter(s => s.shots && s.shots.length > 0)
    .sort((a, b) => getSubjectNumericOrder(a) - getSubjectNumericOrder(b))
    .forEach(s => cardsHtml.push(renderIllustratedBanqueCard(s)));

  unlinkedBank
    .filter(s => !s.shots || s.shots.length === 0)
    .sort((a, b) => getSubjectNumericOrder(a) - getSubjectNumericOrder(b))
    .forEach(s => cardsHtml.push(renderIllustratedBanqueCard(s)));

  if (countSpan) countSpan.textContent = `${cardsHtml.length} ${lang === 'fr' ? 'sujets affiches' : 'topics shown'}`;
  grid.innerHTML = cardsHtml.join('');
};

if (document.readyState !== 'loading') {
  try {
    renderFilterPills();
    renderEditorialDirectory();
    if (selectedPlaceId) selectPlace(selectedPlaceId, false);
  } catch (e) {}
}
