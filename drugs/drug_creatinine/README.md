<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Creatinine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Creatinine_Gastine2022_reference&quot;,&quot;label&quot;:&quot;Gastine_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_creatinine/Creatinine_Gastine2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Creatinine

- **generic name:** Creatinine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11846](https://go.drugbank.com/drugs/DB11846) · **PubChem:** [CID 588](https://pubchem.ncbi.nlm.nih.gov/compound/588)
- **molar mass:** 113.1179 g/mol (C4H7N3O) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Creatinine">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| creatinine | parent | 113.118 | C4H7N3O | DrugBank | [588](https://pubchem.ncbi.nlm.nih.gov/compound/588) | DAgate_2024, Gastine_2022 |

## Start here

> **Gastine_2022_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> neonates with sepsis. [Run it in the simulator](drugs/drug_creatinine/Creatinine_Gastine2022_reference.md?tab=Simulation) · [record](drugs/drug_creatinine/Creatinine_Gastine2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gastine_2022_reference](drugs/drug_creatinine/Creatinine_Gastine2022_reference.md) | ▶ model + simulator | 2-compartment, IV | 4 | Gastine S et al., Simultaneous pharmacokinetic/pharmacody…, The Journal of antimicrobia… (2022) | [10.1093/jac/dkab413](https://doi.org/10.1093/jac/dkab413) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [DAgate_2024_reference](drugs/drug_creatinine/Creatinine_DAgate2024_reference.md) | — | 1-compartment (no model) | 0 (+2 cov.) | D'Agate S et al., Population pharmacokinetics and dose ra…, Pharmacology research & per… (2024) | [10.1002/prp2.1193](https://doi.org/10.1002/prp2.1193) |

## ADME sites

Tissue mappings from the FDA's drug-interaction tables. Compare drugs in [Sites & interactions](sites?drugs=creatinine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | `SLC22A2` substrate, `SLC47A1` substrate, `SLC47A2` substrate | FDA table |
| excretion | liver | `SLC47A1` substrate | FDA table |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 10:31 | 38:53 | 1/1/0 | 0/0/0 | 0/0/0 | 639,175/240,479 | einfracz / qwen3.8-27b | 29 | 20/9 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 5164 matched, 139 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albanell-Fernández_2025 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetic models for vancomycin, gentamicin, and amikacin in neonates, where creatinine is used only as a covariate for renal function, not as the subject drug. |
| popPK | Alqahtani_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Alqahtani_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lithium, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Alqahtani_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not creatinine; creatinine is only mentioned as a covariate (creatinine clearance). |
| popPK | Andrews_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not creatinine; creatinine is only mentioned as a covariate. |
| popPK | Aoki_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amantadine, using creatinine clearance only as a reference for renal function, not as the subject drug. |
| popPK | Azanza_2019 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the antibiotic ceftobiprole, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for imipenem, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Barthelmebs_1993 | irrelevant | 0 | 0 | Creatinine is used only as a marker for renal function (clearance) in a study of cyclosporine A's vascular effects, not as the subject drug for PK parameter estimation. |
| popPK | Blesch_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of capecitabine, using creatinine clearance only as a physiological covariate rather than modeling creatinine's own disposition. |
| popPK | Boonpeng_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for meropenem, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Byrne_2017 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for teicoplanin, not creatinine; creatinine clearance is used only as a covariate. |
| popPK | Carrothers_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug dalbavancin, not creatinine; creatinine is only used as a covariate (creatinine clearance) for renal function. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for sulfamethoxazole and trimethoprim, not for creatinine, which is used only as a covariate (creatinine clearance). |
| popPK | Cheng_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug CC-122, not creatinine; creatinine clearance is only mentioned as a covariate. |
| popPK | Cottrell_2013 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of dolutegravir, and creatinine is mentioned only as a biomarker for renal function affected by dolutegravir's inhibition of OAT2, not as the subject drug for PK parameter estimation. |
| popPK | Cui_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug envafolimab, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | DAgate_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for aciclovir, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Ebihara_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefepime, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Edwards_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug custirsen, using serum creatinine only as a covariate, not as the subject drug. |
| popPK | Ehmann_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of meropenem, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Esmaeili_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Falcão_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eslicarbazepine, and creatinine is only mentioned as a covariate (creatinine clearance) that did not affect the drug's clearance. |
| popPK | Fillastre_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ofloxacin, not creatinine; creatinine is only mentioned as a measure of renal function (creatinine clearance). |
| popPK | Franck_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ganciclovir and valganciclovir, using creatinine clearance only as a covariate rather than as the subject drug. |
| popPK | Francke_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not creatinine; creatinine is only mentioned as a covariate affecting tacrolimus clearance. |
| popPK | Frederiksen_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of epsilon-aminocaproic acid (EACA), using creatinine clearance only as a reference for renal function, not as the subject drug. |
| popPK | Fujishiro_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of KRP-203 and Cyclosporine A, using creatinine clearance only as a renal function marker, not as the subject drug for PK parameter estimation. |
| popPK | Fukushima_2016 | irrelevant | 0 | 0 | Creatinine is used as a biomarker for nephrotoxicity (toxicodynamic endpoint) rather than being the subject drug for pharmacokinetic parameter estimation. |
| popPK | Garcia_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefoxitin, using creatinine only as a diagnostic marker for renal function, not as the subject drug. |
| popPK | Gastine_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of ampicillin and gentamicin, using serum creatinine only as a covariate to estimate glomerular filtration rate, not as the subject drug. |
| popPK | Gilliot_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tranexamic acid (TXA), not creatinine; creatinine is only used as a covariate (estimated creatinine clearance) to model TXA clearance. |
| popPK | Gnann_1983 | irrelevant | 0 | 0 | The paper is a review of acyclovir pharmacokinetics, and creatinine is mentioned only as a marker of renal function/adverse effect, not as the subject drug for PK modeling. |
| popPK | Gomez_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imipenem, not creatinine; creatinine is only used as a marker for renal function (creatinine clearance). |
| popPK | Gong_2014 | irrelevant | 0 | 0 | The study uses serum creatinine as a biomarker for renal function in a rat ischemia/reperfusion model, not as the subject drug for pharmacokinetic analysis. |
| popPK | Goutelle_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefiderocol, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Hamada_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the antibiotics cefmetazole and flomoxef, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Hayball_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketoprofen, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | He_2014 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for vancomycin, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Heffernan_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ceftriaxone, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Helfer_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ceftaroline, using creatinine clearance only as a covariate rather than as the subject drug. |
| popPK | Hockings_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enalapril and enalaprilat, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Hornik_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for milrinone, not creatinine; creatinine is only used as a covariate (creatinine clearance) for renal function. |
| popPK | Jaber_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for phosphoramide mustard (a metabolite of cyclophosphamide), using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for lithium, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Kamel_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of febuxostat, and creatinine is only measured as a diagnostic marker for renal function, not as the subject drug. |
| popPK | Kamel_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for febuxostat, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Karatza_2020 | irrelevant | 0 | 0 | The study models the pharmacokinetics of levetiracetam, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Kauv_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for mycophenolate acid (MPA), not creatinine; creatinine is only used as a covariate for MPA clearance. |
| popPK | Khatri_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gemcitabine and its metabolites, using creatinine clearance only as a covariate rather than modeling creatinine's own disposition. |
| popPK | Komatsu_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for penicillin G, not creatinine; creatinine clearance is used only as a covariate. |
| popPK | Koomen_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atrasentan, using creatinine only as a denominator for the urinary albumin-to-creatinine ratio (UACR) diagnostic metric, not as the subject drug. |
| popPK | Koomen_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of dapagliflozin, using creatinine only as a biomarker for renal function rather than as the subject drug for PK analysis. |
| popPK | Kristensen_1975 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate, using creatinine clearance only as a covariate for renal function rather than as the subject drug. |
| popPK | Kubota_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of naldemedine, where creatinine clearance is used only as a covariate, not as the subject drug. |
| popPK | Laskin_1982 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of acyclovir, using creatinine clearance only as a reference for renal function, not as the subject drug. |
| popPK | Lee_2021 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for vancomycin, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Leil_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of apixaban, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, not creatinine; creatinine is only mentioned as a covariate (creatinine clearance). |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefiderocol, using creatinine clearance only as a covariate rather than modeling creatinine's own disposition. |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for glasdegib, not creatinine; creatinine is only mentioned as a covariate (creatinine clearance). |
| popPK | MacAllister_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nitric oxide pathways where creatinine is used as a test compound, not a pharmacokinetic study of creatinine disposition. |
| popPK | Machleidt_1989 | irrelevant | 0 | 0 | The study investigates platelet aggregation in nephrotic syndrome patients, using creatinine clearance only as a diagnostic inclusion criterion rather than modeling creatinine pharmacokinetics. |
| popPK | Matsuo_2015 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug doripenem, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Medellín-Garibay_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amikacin, not creatinine; creatinine clearance is used only as a covariate. |
| popPK | Menezes_2021 | irrelevant | 0 | 0 | The study focuses on the PK/PD of daptomycin, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Monk_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for niraparib, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Morita-Ogawa_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cisplatin, not creatinine; creatinine is only used as a covariate (Ccr/Scr) to define renal dysfunction. |
| popPK | Mutti_1984 | irrelevant | 0 | 0 | The study focuses on styrene exposure and neuropsychological effects, using creatinine only as a urinary normalization factor, not as the subject drug for PK analysis. |
| popPK | Naik_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vortioxetine, not creatinine; creatinine clearance is only mentioned as a covariate. |
| popPK | Nuthalapati_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of veliparib, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Ohara_2019 | irrelevant | 0 | 0 | The study focuses on warfarin pharmacokinetics and pharmacodynamics, using creatinine clearance only as a covariate for INR prediction rather than modeling creatinine's own disposition. |
| popPK | Okaniwa_1990 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of furosemide, and creatinine is used only as a diagnostic marker for renal function (creatinine clearance), not as the subject drug for PK modeling. |
| popPK | Ose_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of teriparatide, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Patel_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for imipenem and relebactam, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Pearson_1985 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glyburide, and creatinine is only mentioned as a measure of renal function (creatinine clearance), not as the subject drug. |
| popPK | Pigeolet_2007 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for levetiracetam, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rivaroxaban, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Rich_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of momelotinib and its metabolite M21, using creatinine clearance only as a covariate rather than as the subject drug. |
| popPK | Rigo_2020 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and safety of the toxin Phα1β, using creatinine only as a routine biochemical safety marker rather than as the subject drug for PK analysis. |
| popPK | Ripa_1988 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for teicoplanin, not creatinine; creatinine is only used as a renal function marker (creatinine clearance). |
| popPK | Rodjun_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of colistin and sitafloxacin, using creatinine clearance only as a covariate for dose adjustment, not as the subject drug. |
| popPK | Ruehs_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vericiguat, where creatinine is only used as a covariate (creatinine clearance) and not the subject drug. |
| popPK | Salcedo-Mingoarranz_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of digoxin, with creatinine serving only as a covariate rather than the subject drug. |
| popPK | Sennesael_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of perindopril and perindoprilat, using creatinine clearance only as a renal function marker/comparator, not as the subject drug. |
| popPK | Shahid_2016 | irrelevant | 0 | 0 | The study measures serum creatinine levels as a biomarker of nephrotoxicity in rats, not pharmacokinetic parameters (CL, V, etc.) for creatinine as a drug. |
| popPK | Singkham_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for levetiracetam, not creatinine; creatinine is only used as a covariate (creatinine clearance) for renal function. |
| popPK | Soon_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of daptomycin, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Steichert_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for enalapril and enalaprilat, using serum creatinine only as a covariate rather than as the subject drug. |
| popPK | Stephan_1995 | irrelevant | 0 | 0 | The study focuses on the vascular effects of cyclosporine A in rat kidneys, and creatinine is used only as a marker for renal function (clearance), not as the subject drug for PK modeling. |
| popPK | Sukarnjanaset_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Sulaiman_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperacillin and tazobactam, using creatinine clearance only as a covariate rather than modeling creatinine itself. |
| popPK | Suleiman_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of risankizumab, not creatinine, which is only mentioned as a covariate (creatinine clearance). |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for colistin sulfate, not creatinine; creatinine clearance is used only as a covariate. |
| popPK | Tanigawara_1995 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for levofloxacin, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Tavana_2016 | irrelevant | 0 | 0 | The study focuses on respiratory muscle strength in renal transplant patients and uses serum creatinine only as a diagnostic marker for renal function, not as a subject drug for pharmacokinetic modeling. |
| popPK | Thakkar_2017 | irrelevant | 0 | 0 | The study reports population PK parameters for 3,4-diaminopyridine, not creatinine; creatinine is only used as a covariate. |
| popPK | Thyssen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of risperidone, not creatinine; creatinine is only mentioned as a covariate (creatinine clearance). |
| popPK | Toto_1995 | irrelevant | 0 | 0 | The study focuses on blood pressure control and GFR decline in hypertensive nephrosclerosis, using creatinine only as a diagnostic marker for renal function rather than as a subject drug for PK modeling. |
| popPK | Tran_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gabapentin, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Turner_1995 | irrelevant | 0 | 0 | The study focuses on vascular reactivity and hypertension in Zucker rats, using creatinine only as a marker for renal function (urinary excretion) rather than as a subject drug for pharmacokinetic modeling. |
| popPK | Ueshima_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for edoxaban, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Van_2013 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ceftaroline, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Van_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of furosemide, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Varongkriengkrai_2025 | irrelevant | 0 | 0 | The study investigates the antiviral and antibacterial properties of bile acid salts, using creatinine only as a cation for salt formation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wada_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug sparsentan, not creatinine; creatinine clearance is only used as a covariate. |
| popPK | Wan_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of colecalciferol (Vitamin D3), using serum creatinine only as a covariate for renal function, not as the subject drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug meropenem, using creatinine clearance only as a covariate for subgroup analysis, not as the subject drug. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of anrikefon, using creatinine clearance only as a covariate rather than as the subject drug. |
| popPK | Weber_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperacillin-tazobactam, using creatinine clearance only as a covariate for renal function, not as the subject drug. |
| popPK | Welinder_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chromium, using creatinine only as a normalization factor for urinary excretion. |
| popPK | Xie_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for aztreonam and avibactam, not creatinine; creatinine clearance is used only as a covariate. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sarilumab, and creatinine is only mentioned as a covariate (creatinine clearance) rather than the subject drug. |
| popPK | Yamaleyeva_2015 | irrelevant | 0 | 0 | The study focuses on uterine artery dysfunction and placental hypoxia in mice, using serum creatinine only as a diagnostic marker for kidney function rather than as a subject for pharmacokinetic modeling. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for valsartan, with creatinine used only as a covariate for clearance, not as the subject drug. |
| popPK | Yang_2023_2 | irrelevant | 0 | 0 | The study uses serum creatinine as a diagnostic biomarker for kidney disease and does not report pharmacokinetic parameters for creatinine. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ganciclovir, not creatinine; creatinine is only used as a covariate (serum creatinine) to estimate renal function. |
| popPK | Yates_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of AZD9773, where creatinine clearance is used only as a covariate, not as the subject drug. |
| popPK | Yoshimura_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of mycophenolic acid (MPA), and creatinine is only mentioned as a covariate (creatinine clearance) for renal function, not as the subject drug. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of mycophenolic acid (MPA), using serum creatinine only as a covariate, not as the subject drug. |
| popPK | Yu_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, using creatinine clearance only as a covariate, not as the subject drug. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The study models the pharmacokinetics of cotadutide, using creatinine only as a denominator in the urine albumin-to-creatinine ratio (UACR) biomarker, not as the subject drug. |
| popPK | Zhao_2014 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for vancomycin, not creatinine; creatinine is only used as a covariate (creatinine clearance). |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not creatinine; creatinine is only used as a covariate. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The study models the pharmacokinetics of tacrolimus, using serum creatinine only as a covariate rather than as the subject drug. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for paclitaxel liposome, not creatinine; creatinine is only mentioned as a covariate (serum creatinine/creatinine clearance) that did not influence paclitaxel PK. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tigecycline, not creatinine; creatinine is only mentioned as a covariate (baseline concentration) affecting tigecycline clearance. |
| popPK | Zhou_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for mezlocillin, not creatinine; creatinine is only mentioned as a covariate. |
| popPK | van_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dapagliflozin, not creatinine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcreatinine%5D&amp;body=Drug%3A%20creatinine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_creatinine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 10:27 UTC</sub>
