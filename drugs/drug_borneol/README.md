<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Borneol&quot;}]"></div>

# Borneol

- **generic name:** Borneol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11288](https://go.drugbank.com/drugs/DB11288) · **PubChem:** none
- **molar mass:** 154.2493 g/mol (C10H18O) — DrugBank
- **groups:** approved, investigational

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Borneol">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| borneol | parent | 154.249 | C10H18O | DrugBank | — | Lu_2011, Zhao_2012, Zhu_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states heart, brain, muscle, skin, other, spl…</sub> | [Zhu_2024_nlmixr2lib_dog_pbpk](drugs/drug_borneol/Borneol_Zhu2024_nlmixr2lib_dog_pbpk.md) | — | nonlinear / manual (no model) | 0 | Zhu X et al., Prediction of SPT-07A Pharmacokinetics…, Pharmaceutics (2024) | [10.3390/pharmaceutics16121596](https://doi.org/10.3390/pharmaceutics16121596) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states heart, brain, muscle, skin, other, spl…</sub> | [↳ nlmixr2lib_human_pbpk](drugs/drug_borneol/Borneol_Zhu2024_nlmixr2lib_human_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states heart, brain, muscle, skin, other, spl…</sub> | [↳ nlmixr2lib_rat_pbpk](drugs/drug_borneol/Borneol_Zhu2024_nlmixr2lib_rat_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Lu_2011_reference](drugs/drug_borneol/Borneol_Lu2011_reference.md) | — | 1-compartment (no model) | 0 | Lu Y et al., [Study on pharmacokinetics of borneol i…, Zhongguo Zhong yao za zhi =… (2011) | — |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Zhao_2012_reference](drugs/drug_borneol/Borneol_Zhao2012_reference.md) | — | 1-compartment (no model) | 3 | Zhao JY et al., Comparative pharmacokinetic studies of…, Journal of Zhejiang Univers… (2012) | [10.1631/jzus.B1200142](https://doi.org/10.1631/jzus.B1200142) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=borneol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: TRPV3 (activator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 23:20 | 18:09 | 3/2/0 | 0/0/0 | 0/0/0 | 583,119/34,504 | einfracz / qwen3.8-27b | 17 | 4/13 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 164 matched, 94 returned
- **screened:** 16  ·  **relevant:** 6
- **records:** 5  ·  extracted 0  ·  needs review 3  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lu_2011.pdf` | Lu Y et al., [Study on pharmacokinetics of borneol i…, Zhongguo Zhong yao za zhi =… (2011) | popPK | 10 |  | [22097329](https://pubmed.ncbi.nlm.nih.gov/22097329) | The study reports quantitative pharmacokinetic parameters (AUC, half-lives, Cmax) for borneol in rats following IV injection, with values explicitly listed in the abstract. |
| `Xu_2011.pdf` | Xu X et al., Pharmacokinetic study of borneol and me…, Planta medica (2011) | popPK | 9 | [10.1055/s-0030-1270998](https://doi.org/10.1055/s-0030-1270998) | [21484670](https://pubmed.ncbi.nlm.nih.gov/21484670) | Study reports PK parameters for borneol in rats using a compartmental model, but specific values for CL, V, t1/2, etc., are not listed in the provided abstract text (only Cmax and Tmax). |
| `Zhao_2012.pdf` | Zhao JY et al., Comparative pharmacokinetic studies of…, Journal of Zhejiang Univers… (2012) | popPK | 9 | [10.1631/jzus.B1200142](https://doi.org/10.1631/jzus.B1200142) | [23225854](https://pubmed.ncbi.nlm.nih.gov/23225854) | The study is a quantitative PK study in mice with absolute bioavailability (F) and brain targeted coefficients (Re) explicitly stated, but specific parameters like clearance and volume of distribution are not provided in the text. |
| `Hou_2021.pdf` | Hou MZ et al., Pharmacokinetic and tissue distribution…, Journal of chromatography.… (2021) | popPK | 8 | [10.1016/j.jchromb.2021.122904](https://doi.org/10.1016/j.jchromb.2021.122904) | [34479182](https://pubmed.ncbi.nlm.nih.gov/34479182) | The study reports PK data for borneol as a constituent of an essential oil in rats, but the specific quantitative parameters are not included in the provided evidence text. |
| `Song_2002.pdf` | Song HT et al., [Studies on heart-protecting musk pH-de…, Yao xue xue bao = Acta phar… (2002) | popPK | 8 |  | [12567868](https://pubmed.ncbi.nlm.nih.gov/12567868) | The study reports pharmacokinetic parameters (MRT, model fit) for borneol in humans, but key quantitative values like clearance and volume are missing, and Cmax/Tmax values are described relative to a comparator without absolute numbers. |
| `Zhang_2025.pdf` | Zhang KX et al., [Multiscale structure of small-molecule…, Zhongguo Zhong yao za zhi =… (2025) | popPK | 8 | [10.19540/j.cnki.cjcmm.20250916.304](https://doi.org/10.19540/j.cnki.cjcmm.20250916.304) | [41508258](https://pubmed.ncbi.nlm.nih.gov/41508258) | The study is a pharmacokinetic evaluation of a borneol formulation in vivo, but the specific quantitative parameter values (CL, V, t1/2, etc.) are not present in the provided evidence text. |
| `Huang_2025_2.pdf` | Huang GQ et al., [Rationality of formula composition of…, Zhongguo Zhong yao za zhi =… (2025) | popPK | 7 | [10.19540/j.cnki.cjcmm.20250822.201](https://doi.org/10.19540/j.cnki.cjcmm.20250822.201) | [41508278](https://pubmed.ncbi.nlm.nih.gov/41508278) | The study is a pharmacokinetic study in rabbits measuring borneol, but the specific quantitative parameter values (Cmax, AUC, etc.) are not listed in the provided abstract/evidence. |
| `Li_2017.pdf` | Li T et al., Simultaneous determination of tanshinol…, Biomedical chromatography :… (2017) | popPK | 5 | [10.1002/bmc.3889](https://doi.org/10.1002/bmc.3889) | [28164352](https://pubmed.ncbi.nlm.nih.gov/28164352) | Borneol is a component of the multi-herb preparation (Dantonic pill), and the paper focuses on the PK of six other constituents, with no quantitative PK parameters reported for borneol itself. |
| `Ye_2021.pdf` | Ye X et al., Borneol-modified tanshinone IIA liposom…, Drug development and indust… (2021) | popPK | 5 | [10.1080/03639045.2021.1908331](https://doi.org/10.1080/03639045.2021.1908331) | [33834937](https://pubmed.ncbi.nlm.nih.gov/33834937) | The study reports pharmacokinetic parameters for borneol in a co-formulated liposome system in rats, but the specific numeric values are described qualitatively (e.g., "increased", "decreased") without listing the actual data in the provided text. |

<sub>queue written 2026-12-11 23:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cai_2025 | irrelevant | 0 | 0 | Borneol is a co-delivered component in a liposomal formulation for rapamycin, not the subject drug, and no borneol-specific PK parameters are reported. |
| popPK | Ceylan_2016 | irrelevant | 0 | 0 | The paper reports the chemical composition and in vitro antioxidant/enzyme inhibitory activities of essential oil, not the pharmacokinetic parameters of borneol. |
| popPK | Chai_2009 | irrelevant | 1 | 1 | Borneol is used as an absorption enhancer for a neurotoxin-loaded nanoparticle, not as the subject drug, so the reported PK parameters (tmax, cmax, AUC, t1/2) belong to the neurotoxin, not borneol. |
| popPK | Chaúque_2025 | irrelevant | 0 | 0 | The paper is a scoping review of phytoproducts' amoebicidal activity and mentions borneol only as a candidate for future pharmacokinetic studies, reporting no PK parameters. |
| popPK | Chebbac_2022 | irrelevant | 0 | 0 | This is an in vitro study on the antioxidant and antimicrobial properties of essential oil, not a pharmacokinetic study of borneol. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Panax notoginseng saponins, not borneol, which is only listed as an ingredient in the formulation. |
| popPK | Cui_2026 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of tetramethylpyrazine (TMP), with borneol acting as a permeation enhancer/comparator rather than the subject drug. |
| popPK | El_2022 | irrelevant | 0 | 0 | The paper is a phytochemical and biological activity study (antioxidant, antifungal, insecticidal) of Lavandula dentata essential oil, not a pharmacokinetic study of borneol. |
| popPK | El_2024 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and antioxidant activity of essential oils, not the pharmacokinetics of borneol. |
| popPK | Gao_2019 | irrelevant | 2 | 0 | Borneol is used as a bioavailability enhancer for curcumin, and no PK parameters for borneol itself are reported. |
| popPK | Granger_2005 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of borneol's mechanism of action on GABA receptors, not a pharmacokinetic study. |
| popPK | Guan_2024 | irrelevant | 0 | 0 | The study evaluates a novel hybrid compound (3a) containing borneol as a moiety for its neuroprotective effects in stroke models, rather than performing a pharmacokinetic study on borneol itself. |
| popPK | Hall_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of receptor modulation (GABAA and glycine receptors) using borneol as a test compound, containing no pharmacokinetic data. |
| popPK | Hong_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for metformin, with borneol used only as an excipient/permeation enhancer in the drug delivery system, not as the subject drug. |
| popPK | Hou_2021 | relevant | 8 | 2 | The study reports PK data for borneol as a constituent of an essential oil in rats, but the specific quantitative parameters are not included in the provided evidence text. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | This is a review article summarizing pharmacological activities and mechanisms, not an original study reporting quantitative population-pharmacokinetic parameters (CL, V, ka, etc.) for borneol. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The paper focuses on the synthesis and fungicidal activity of borneol-containing derivatives, not on the pharmacokinetics of borneol itself. |
| popPK | Huang_2025_2 | relevant | 7 | 0 | The study is a pharmacokinetic study in rabbits measuring borneol, but the specific quantitative parameter values (Cmax, AUC, etc.) are not listed in the provided abstract/evidence. |
| popPK | Ilić_2026 | irrelevant | 0 | 0 | The paper is a plant physiology study on lavender essential oil composition and yield, not a pharmacokinetic study of borneol. |
| popPK | Ishii_2012 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of morphine glucuronidation inhibition by borneol, not a pharmacokinetic study measuring disposition parameters for borneol itself. |
| popPK | Jiang_2014 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters for ginsenosides (Rb1, Rc, Re, Rg1) to assess the effect of borneol on their absorption, not the pharmacokinetic parameters of borneol itself. |
| popPK | Kaur_2026 | irrelevant | 0 | 0 | The paper is a network pharmacology and molecular docking study on phytochemicals from Mentha arvensis; borneol is merely listed as a screened compound with no pharmacokinetic parameter data reported. |
| popPK | Kim_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupropion and its metabolite in the context of a drug interaction with woohwangcheongsimwon (which contains borneol), but does not report pharmacokinetic parameters for borneol itself. |
| popPK | Li_2006 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of propofol (with borneol as an inhibitor/co-administered agent), and no quantitative PK parameters for borneol itself are reported. |
| popPK | Li_2017 | irrelevant | 5 | 0 | Borneol is a component of the multi-herb preparation (Dantonic pill), and the paper focuses on the PK of six other constituents, with no quantitative PK parameters reported for borneol itself. |
| popPK | Liu_2010 | irrelevant | 0 | 0 | The study investigates the metabolism of tanshinol borneol ester (DBZ), not borneol itself, and focuses on in vitro microsomal stability rather than quantitative population pharmacokinetic parameters for borneol. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study is a mechanistic investigation of immune regulation by borneol in HPV infection, not a pharmacokinetic study, and reports no PK parameters. |
| popPK | Long_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of baicalin (BA) as a payload in liposomes, with borneol serving only as a targeting/excipient agent, and no quantitative PK parameters for borneol itself are reported in the evidence. |
| popPK | Lu_2011_2 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of geniposide (with borneol as an enhancer), not borneol itself, and does not report borneol's own disposition parameters. |
| popPK | Luo_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the subject drug osthole, with borneol acting as a co-administered enhancer/comparator, not the primary subject. |
| popPK | Lv_2018 | irrelevant | 2 | 1 | The study measures the pharmacokinetics of ginkgolide B (GB) to evaluate the efficacy of borneol as a liposome modifier for BBB permeation, not the disposition parameters of borneol itself. |
| popPK | Ma_2020 | irrelevant | 2 | 1 | The study measures the pharmacokinetic parameters of vinpocetine (the subject drug), using borneol only as a co-administered enhancer/comparator, and does not report PK values for borneol itself. |
| popPK | Mao_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of alkaloids from Rhizoma Corydalis Decumbentis, with borneol used only as a co-administered agent to study its effect on corneal penetration, not as the subject drug for PK parameter estimation. |
| popPK | Mei_2023 | irrelevant | 2 | 0 | The paper is a systematic review summarizing history, stereochemistry, and quality assessment, and contains no original quantitative pharmacokinetic parameter values (CL, V, ka, etc.) in the provided text. |
| popPK | Mei_2024 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of Panax notoginseng saponins (PNS), with borneol serving as an adjuvant/co-administered agent rather than the subject drug for which disposition parameters are reported. |
| popPK | Mssillou_2022 | irrelevant | 0 | 0 | The paper describes the chemical composition and biological activities (antioxidant, antimicrobial, insecticidal) of essential oil from Dittrichia viscosa, with no pharmacokinetic study or disposition parameters for borneol. |
| popPK | Naveed_2025 | irrelevant | 0 | 0 | The paper is a computational in silico study on drug targeting and binding affinity, not a pharmacokinetic study measuring disposition parameters for borneol. |
| popPK | Nie_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the compound tanshinol borneol ester (DBZ), not borneol itself, and no borneol-specific PK parameters are reported. |
| popPK | Oboh_2015 | irrelevant | 0 | 0 | This paper investigates the enzyme inhibition and antioxidant properties of clove bud essential oil, with borneol identified only as a minor chemical constituent (0.25%), and does not report any pharmacokinetic parameters. |
| popPK | Qi_2023 | irrelevant | 2 | 1 | Borneol is studied primarily as an enzyme inhibitor (UGTs) affecting edaravone's PK; while a fold-change in borneol AUC is mentioned, specific quantitative disposition parameters (CL, V, ka) for borneol are not reported. |
| popPK | Qin_2010 | irrelevant | 1 | 0 | The paper studies the pharmacokinetics of bergenin, using borneol as a comparator/absorption enhancer rather than the subject drug. |
| popPK | Ren_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and distribution of ganciclovir (GCV) in mice, using borneol merely as a chemical modifier for the drug delivery vehicle (SLNs), rather than as the subject drug. |
| popPK | Schepetkin_2022 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory activity of borneol in human neutrophils (in vitro), reporting pharmacodynamic parameters (EC50, IC50) rather than pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Shao_2020 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of CDCOPC components (e.g., salvianolic acid B, tanshinone IIA) where borneol acts as a bioavailability enhancer/co-administered agent, not as the subject drug, and no quantitative PK parameters for borneol itself are provided in the evidence. |
| popPK | Silva_2016 | irrelevant | 0 | 0 | The study analyzes chemical composition and pharmacological properties of essential oils, not the pharmacokinetics of borneol. |
| popPK | Silva_2021 | irrelevant | 0 | 0 | The paper investigates the PK of escitalopram and paroxetine, with borneol serving only as a component of the formulation (NLC) rather than the subject drug for PK parameter estimation. |
| popPK | Sokolova_2021 | irrelevant | 0 | 0 | The study is a preclinical antiviral activity assessment of borneol derivatives, reporting virological endpoints (EC50) rather than population-pharmacokinetic parameters for borneol. |
| popPK | Song_2002 | relevant | 8 | 3 | The study reports pharmacokinetic parameters (MRT, model fit) for borneol in humans, but key quantitative values like clearance and volume are missing, and Cmax/Tmax values are described relative to a comparator without absolute numbers. |
| popPK | Su_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tetramethylpyrazine phosphate (TMPP), with borneol used only as a bioavailability enhancer/co-administered agent, and no PK parameters for borneol itself are provided. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | This is a review of the plant Peucedanum decursivum and does not contain any pharmacokinetic data for borneol. |
| popPK | Tao_2024_2 | irrelevant | 0 | 0 | This is a review of the plant Lindera aggregata and explicitly states that in-depth pharmacokinetic research is necessary in the future, meaning no original PK data for borneol is reported. |
| popPK | Vogt-Eisele_2007 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of TRPV3 channel activation by monoterpenoids, containing no pharmacokinetic data. |
| popPK | Wang_2012 | irrelevant | 2 | 1 | Borneol is used as a control formulation/comparator agent to study the pharmacokinetics of tetramethylpyrazine, not as the subject drug. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | Borneol is used only as a permeation enhancer for geniposide, not as the subject drug for PK parameter estimation. |
| popPK | Wu_2014 | irrelevant | 1 | 0 | The study investigates borneol's effect as an inhibitor on the pharmacokinetics of nimodipine, rather than reporting quantitative PK parameters (CL, V, ka) for borneol itself. |
| popPK | Wu_2014_2 | irrelevant | 0 | 0 | The study investigates the synergistic neuroprotective effects of edaravone and borneol in a rat stroke model and reports pharmacodynamic efficacy metrics (Emax, ED50) rather than pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The study investigates the mechanistic role of borneol in promoting lymphatic clearance of amyloid-beta in mice and does not report pharmacokinetic parameters (CL, V, t1/2) for borneol itself. |
| popPK | Xin_2014 | irrelevant | 0 | 0 | The study investigates the effect of borneol on the pharmacokinetics of meropenem, not borneol's own pharmacokinetic parameters. |
| popPK | Xu_2011 | relevant | 9 | 2 | Study reports PK parameters for borneol in rats using a compartmental model, but specific values for CL, V, t1/2, etc., are not listed in the provided abstract text (only Cmax and Tmax). |
| popPK | Xu_2014_2 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of geniposide, with borneol serving only as a component to evaluate its effect on geniposide absorption, and no quantitative PK parameters for borneol itself are reported. |
| popPK | Yan-Yu_2007 | irrelevant | 1 | 1 | Borneol is used as an absorption enhancer for tetramethylpyrazine phosphate (TMPP), and the pharmacokinetic parameters reported are exclusively for TMPP, not for borneol. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | Borneol is used as a coating agent (PEG-Borneol) for nanoparticles delivering docetaxel, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ye_2018 | irrelevant | 0 | 0 | The study investigates the lymphatic pharmacokinetics of SN-38 nanoliposomes using borneol as a penetration enhancer/co-administered agent, not reporting PK parameters for borneol itself. |
| popPK | Ye_2021 | relevant | 5 | 0 | The study reports pharmacokinetic parameters for borneol in a co-formulated liposome system in rats, but the specific numeric values are described qualitatively (e.g., "increased", "decreased") without listing the actual data in the provided text. |
| popPK | Ye_2024 | irrelevant | 0 | 0 | The study focuses on the mechanistic effects of borneol on meningeal lymphatic valves in an Alzheimer's disease model, with no pharmacokinetic parameters reported. |
| popPK | Yu_2013 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of geniposide in the presence of borneol, treating borneol as an enhancer/probe rather than the subject drug, and no PK parameters for borneol itself are reported. |
| popPK | Yu_2013_2 | irrelevant | 4 | 1 | The study reports on the tissue distribution (delivery) of borneol in brain regions but does not provide quantitative compartmental PK parameters (CL, V, ka) in the provided text. |
| popPK | Zeng_2013 | irrelevant | 1 | 0 | The paper is a systematic review focusing on other Chinese medicines, where borneol is only mentioned briefly as an absorption enhancer for other drugs without original quantitative PK parameter values. |
| popPK | Zeng_2021 | irrelevant | 0 | 0 | This is a systematic review of a complex TCM formula (Fufang Danshen Tablet) and does not report original quantitative pharmacokinetic parameters for borneol as the subject drug. |
| popPK | Zhang_2013 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters (clearance, AUC) for the probe drug midazolam to assess CYP3A induction, not for borneol itself. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of kaempferol (the subject drug), while borneol is used only as an adjuvant/co-administered agent to test its effect on the blood-brain barrier. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for Danshen herb pairs (Danshen-Honghua and Danshen-Bingpian) and does not mention or report PK parameters for borneol. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of colchicine as a model drug to evaluate borneol-modified ethosomes; borneol is used as a penetration enhancer or carrier component, not the subject drug for PK parameter reporting. |
| popPK | Zhang_2020 | irrelevant | 2 | 0 | Borneol is used as an auxiliary drug (permeation enhancer/vehicle component) for baicalin, and the reported pharmacokinetic parameters relate to baicalin, not borneol. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | Borneol is used as an enhancer/comparator to study the PK of tanshinone IIA, salvianolic acid B, and ginsenoside Rg1, not as the primary subject drug. |
| popPK | Zhang_2025 | relevant | 8 | 2 | The study is a pharmacokinetic evaluation of a borneol formulation in vivo, but the specific quantitative parameter values (CL, V, t1/2, etc.) are not present in the provided evidence text. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | The study investigates p-cresol toxicity in HepaRG cells using l-borneol as a glucuronidation inhibitor, not as the subject drug for pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bborneol%5D&amp;body=Drug%3A%20borneol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_borneol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 23:16 UTC</sub>
