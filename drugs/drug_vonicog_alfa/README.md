<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;vonicog alfa&quot;}]"></div>

# vonicog alfa

- **generic name:** vonicog alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12872](https://go.drugbank.com/drugs/DB12872) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Vonicog_alfa">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states fviii</sub> | [Bauer_2023_nlmixr2lib](drugs/drug_vonicog_alfa/VonicogAlfa_Bauer2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Bauer A et al., Pharmacokinetic-Pharmacodynamic Compari…, Journal of blood medicine (2023) | [10.2147/JBM.S395845](https://doi.org/10.2147/JBM.S395845) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Daniel_2026_reference](drugs/drug_vonicog_alfa/VonicogAlfa_Daniel2026_reference.md) | — | general linear (no model) | 3 (+1 cov.) | Daniel MY et al., Modeling response to high-purity von Wi…, Blood advances (2026) | [10.1182/bloodadvances.2025017898](https://doi.org/10.1182/bloodadvances.2025017898) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Daniel_2026_FVIII_C](drugs/drug_vonicog_alfa/pd_Daniel_2026_FVIII_C.md) | factor VIII ← von Willebrand factor · indirect response — drug inhibits the loss of factor VIII | — | Daniel MY et al., Modeling response to high-purity von Wi…, Blood advances (2026) | [10.1182/bloodadvances.2025017898](https://doi.org/10.1182/bloodadvances.2025017898) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 18:33 | 11:19 | 1/1/0 | 1/0/0 | 0/0/0 | 380,795/35,711 | einfracz / qwen3.8-27b | 8 | 7/1 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 577 matched, 83 returned
- **screened:** 7  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Atiq_2024 | irrelevant | 0 | 0 | The paper is a review of von Willebrand factor (VWF), which is a completely different molecule from the drug vonicog_alfa, and contains no pharmacokinetic data. |
| popPK | Batlle_1987 | irrelevant | 0 | 0 | The study examines von Willebrand factor (vWF), not the drug vonicog alfa. |
| popPK | Bergstrand_2022 | irrelevant | 0 | 0 | The paper studies caplacizumab, not vonicog_alfa. |
| popPK | Bhatti_2023 | irrelevant | 0 | 0 | The paper is a review of neurological complications in hereditary bleeding disorders (hemophilia, vWD) and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | Björkman_2001 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of coagulation factors (FVIII, FIX, FVIIa) and does not contain data for vonicog_alfa. |
| popPK | Bodewes_2023 | irrelevant | 0 | 0 | The study focuses on hemostatic protein production in liver grafts and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | Casari_2013 | irrelevant | 0 | 0 | The paper concerns von Willebrand factor (VWF), which is a distinct protein from the target drug vonicog_alfa (vincog Alfa), and contains no pharmacokinetic data for the drug. |
| popPK | Casonato_2016 | irrelevant | 0 | 0 | The paper studies von Willebrand disease, a bleeding disorder, not the pharmacokinetics of the drug vonicog_alfa (vonacog alfa). |
| popPK | Castaman_2009 | irrelevant | 0 | 0 | The paper discusses von Willebrand disease and factor survival, not the pharmacokinetics of the drug vonicog_alfa. |
| popPK | Castaman_2019 | irrelevant | 0 | 0 | The paper discusses the clinical management of von Willebrand disease in pregnancy and does not contain pharmacokinetic data for vonicog alfa. |
| popPK | Childers_2022 | irrelevant | 0 | 0 | The paper is a structural review of blood coagulation factor VIII and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | Chion_2024 | irrelevant | 0 | 0 | The paper discusses a different drug (rondaptivon pegol/BT200) and its effect on von Willebrand factor, not vonicog_alfa. |
| popPK | Comerford_2023 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Daniel_2026 | irrelevant | 0 | 0 | The study models the pharmacokinetics of von Willebrand factor (VWF) and factor VIII (FVIII), not vonicog_alfa. |
| popPK | Davison_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of vasopressin and desmopressin (dDAVP), not vonicog_alfa. |
| popPK | Denis_2008 | irrelevant | 0 | 0 | The paper is a review of von Willebrand factor (VWF), not the drug vonicog_alfa, and contains no PK data for the subject drug. |
| popPK | Ehrlich_2013 | irrelevant | 0 | 0 | The paper is a general review of Baxter's pipeline for haemophilia and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | El_2024 | irrelevant | 0 | 0 | The paper concerns von Willebrand factor (VWF) as a biomarker for thrombosis, not the pharmacokinetics of vonicog alfa. |
| popPK | Favaloro_2006 | irrelevant | 0 | 0 | The paper discusses von Willebrand disease, not the drug vonicog alfa. |
| popPK | Freson_2019 | irrelevant | 0 | 0 | The paper discusses platelet clearance and megakaryopoiesis in von Willebrand disease, not the pharmacokinetics of the drug vonicog_alfa. |
| popPK | Gadisseur_2009 | irrelevant | 0 | 0 | The paper describes the laboratory diagnosis and molecular classification of von Willebrand disease, focusing on the protein von Willebrand factor (VWF), which is a completely different entity from the drug vonicog_alfa. |
| popPK | Grewal_2010 | irrelevant | 0 | 0 | The paper discusses the Ashwell-Morell receptor and coagulation mechanisms, with no mention of vonicog_alfa or its pharmacokinetics. |
| popPK | Gritsch_2022 | relevant | 8 | 0 | The paper reports a population PK model for vonicog alfa in humans, but specific numeric parameter values (CL, V, Q, t1/2) are not present in the provided text, likely residing in figures or supplementary materials. |
| popPK | Guillet_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of Factor VIII and von Willebrand factor in response to desmopressin, not the drug vonicog_alfa. |
| popPK | Heijdra_2022 | irrelevant | 0 | 0 | The paper is a study protocol for von Willebrand disease treatment (involving von Willebrand factor, not the drug vonicog_alfa) and contains no PK parameters for the target drug. |
| popPK | Hollifield_2020 | irrelevant | 0 | 0 | The paper is about caplacizumab, not vonicog_alfa. |
| popPK | Holvoet_1997 | irrelevant | 0 | 0 | The paper discusses the mechanisms of thrombosis and atherosclerosis and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | James_2024 | irrelevant | 0 | 0 | The paper is a review of von Willebrand disease, not a pharmacokinetic study of the drug vonicog_alfa. |
| popPK | Javitt_2020 | irrelevant | 0 | 0 | The paper describes the structural assembly mechanism of mucin and von Willebrand Factor polymers and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | Joseph_2023 | irrelevant | 0 | 0 | The paper is a narrative review of Thrombotic Thrombocytopenic Purpura (TTP) and ADAMTS13, containing no data on the pharmacokinetics of vonicog_alfa. |
| popPK | Kremer_2017 | irrelevant | 0 | 0 | The paper describes the pathophysiology of Thrombotic Thrombocytopenic Purpura (TTP) and does not contain pharmacokinetic data for vonicog alfa. |
| popPK | Lee-Sundlov_2020 | irrelevant | 0 | 0 | The paper is a review of glycosylation in transfusion medicine and does not involve the drug vonicog_alfa or report any pharmacokinetic parameters. |
| popPK | Leebeek_2024 | irrelevant | 2 | 1 | The study focuses on exposure-response relationships for bleeding events and cites PK parameters but does not report the actual quantitative PK parameter values (CL, V, etc.) for vonicog alfa in the provided text; those values are in referenced supplementary materials or previous studies. |
| popPK | Lenting_2007 | irrelevant | 0 | 0 | no_text gate: only 61 chars of text extracted (&lt; 400) |
| popPK | Lenting_2010 | irrelevant | 0 | 0 | The paper is a review of the glycosylation and clearance of Factor VIII and von Willebrand factor, which are unrelated to the drug vonicog_alfa. |
| popPK | Lenting_2015 | irrelevant | 0 | 0 | The paper is a review of von Willebrand factor (VWF) pharmacology and pathogenesis, not vonicog alfa. |
| popPK | Lethagen_1992 | irrelevant | 0 | 0 | The paper is a clinical study regarding Factor VIII and von Willebrand factor in von Willebrand disease, not a pharmacokinetic study of the drug vonicog alfa (which is likely a typo for vonoprazan or unrelated, but certainly not vWF concentrates). |
| popPK | Lozier_1993 | irrelevant | 0 | 0 | The paper discusses porcine factor VIII for hemophilia and does not report pharmacokinetic parameters for vonicog alfa. |
| popPK | Lunghi_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Factor VIII in hemophilia A patients, not vonicog alfa. |
| popPK | Mammen_1992 | irrelevant | 0 | 0 | The paper discusses coagulation abnormalities in liver disease and does not report any pharmacokinetic parameters for vonicog_alfa. |
| popPK | Matucci-Cerinic_1990 | irrelevant | 0 | 0 | The paper investigates angiotensin converting enzyme (ACE) and von Willebrand Factor in systemic sclerosis, and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | Morfini_1991 | irrelevant | 0 | 0 | The paper studies Factor VIII concentrates (Hemofil M, Monoclate HT/P) in hemophilia patients and does not report any pharmacokinetic parameters for vonicog alfa. |
| popPK | Morfini_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of factor VIII in von Willebrand disease, which is a different drug from vonicog_alfa. |
| popPK | Moser_2024 | irrelevant | 0 | 0 | The paper is a review of von Willebrand disease treatments and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | ODonnell_2023 | irrelevant | 0 | 0 | The paper reviews von Willebrand disease (a bleeding disorder related to von Willebrand factor), which is a completely different biological entity and drug target from the specified drug "vonico |
| popPK | OSullivan_2018 | irrelevant | 0 | 0 | The paper discusses von Willebrand factor, not the drug vonicog_alfa, and is a review without specific PK parameter values for the target drug. |
| popPK | Ogawa_2023 | irrelevant | 0 | 0 | The paper is a clinical review of autoimmune coagulation factor deficiency and does not contain any pharmacokinetic data or parameters for vonicog_alfa. |
| popPK | Peyron_2025 | irrelevant | 0 | 0 | The study is about a bispecific nanobody (KB-V13A12) for von Willebrand disease, not the pharmacokinetics of vonicog alfa. |
| popPK | Quach_2018 | irrelevant | 0 | 0 | The paper is a review on platelet clearance mechanisms and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | Quach_2022 | irrelevant | 0 | 0 | The paper is a review of platelet clearance mechanisms and GPIb-IX-V function, not a pharmacokinetic study of vonicog alfa. |
| popPK | Rauch_2023 | irrelevant | 0 | 0 | The paper investigates platelet clearance mechanisms in ECMO and is unrelated to the pharmacokinetics of vonicog alfa. |
| popPK | Saadalla_2023 | irrelevant | 0 | 0 | The paper is a review of Von Willebrand Factor (VWF) analysis and is unrelated to the pharmacokinetics of vonicog alfa. |
| popPK | Sacco_2025 | irrelevant | 0 | 0 | The study focuses on von Willebrand factor (VWF) variants and uses in silico computational models, not pharmacokinetic studies of the drug vonicog alfa. |
| popPK | Sanz_2022 | irrelevant | 0 | 0 | The paper is a general review on biomarkers for antimicrobial pharmacokinetics in sepsis and does not report specific pharmacokinetic parameters for vonicog_alfa. |
| popPK | Schaller_2013 | irrelevant | 0 | 0 | The paper discusses the pathophysiology of acquired thrombotic thrombocytopenic purpura (TTP) and ADAMTS13 autoimmunity, with no mention of vonicog_alfa or its pharmacokinetics. |
| popPK | Seidizadeh_2021 | irrelevant | 0 | 0 | The paper is a review of von Willebrand disease type 2N and does not contain pharmacokinetic data for vonicog_alfa. |
| popPK | Seidizadeh_2023 | irrelevant | 0 | 0 | The paper investigates von Willebrand factor (VWF) clearance, not vonicog alfa, and does not report any pharmacokinetic parameters for the subject drug. |
| popPK | Seidizadeh_2024 | irrelevant | 0 | 0 | The paper discusses the genetics and diagnosis of von Willebrand disease, not the pharmacokinetics of the drug vonicog_alfa. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The paper focuses on the clearance of von Willebrand factor (VWF) by macrophages in sickle cell anemia mice and does not study the drug vonicog_alfa or its pharmacokinetic parameters. |
| popPK | Shieh_1995 | irrelevant | 0 | 0 | The study investigates endothelial markers in heat stroke and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | Singal_2016 | irrelevant | 2 | 0 | The text is an abstract of a review article that describes the drug's approval and scope but does not report any specific quantitative pharmacokinetic parameter values (e.g., clearance, volume) in the provided evidence. |
| popPK | Swystun_2018 | irrelevant | 0 | 0 | The paper discusses von Willebrand factor (VWF), a different drug/protein, not vonicog alfa. |
| popPK | Swystun_2023 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of Factor VIII in hemophilia A, not vonicog alfa (which is typically an anti-coagulation or hemophilia-related agent, but this text is specifically about FVIII genetics and PK modifiers, not vonicog alfa's disposition). |
| popPK | Tran_2020 | irrelevant | 2 | 0 | This is a comprehensive review of vonicog alfa that discusses pharmacokinetics qualitatively, but no quantitative PK parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | Underwood_2023 | irrelevant | 0 | 0 | The paper discusses ADAMTS-13 pharmacokinetics in TTP patients, not vonicog_alfa. |
| popPK | Underwood_2025 | irrelevant | 0 | 0 | The study investigates protein-ligand interactions of the stabilin-2 receptor and does not report any pharmacokinetic parameters for the drug vonicog_alfa. |
| popPK | Ward_2019 | irrelevant | 0 | 0 | The paper is a review of von Willebrand factor (VWF) sialylation and is unrelated to the drug vonicog_alfa. |
| popPK | Yada_2025 | irrelevant | 0 | 0 | The paper discusses efanesoctocog alfa (a Factor VIII product), not vonicog alfa, and the provided evidence contains no quantitative PK parameters for the subject drug. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is a genetic association study on thrombotic microangiopathy and does not report any pharmacokinetic parameters for vonicog_alfa. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | The paper studies ADAMTS-13 activity in thrombotic thrombocytopenic purpura and does not report pharmacokinetic parameters for vonicog_alfa. |
| popPK | van_1995 | irrelevant | 0 | 0 | no_text gate: only 113 chars of text extracted (&lt; 400) |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper investigates von Willebrand Factor (a coagulation protein), not the drug vonicog_alfa, and reports no PK parameters for vonicog_alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvonicog_alfa%5D&amp;body=Drug%3A%20vonicog_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vonicog_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 18:31 UTC</sub>
