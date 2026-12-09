<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V03A&quot;,&quot;href&quot;:&quot;atc/V03A.md&quot;},{&quot;label&quot;:&quot;glutathione&quot;}]"></div>

# glutathione

- **generic name:** glutathione
- **ATC codes:** `V03AB32`
- **DrugBank:** [DB00143](https://go.drugbank.com/drugs/DB00143) · **PubChem:** [CID 124886](https://pubchem.ncbi.nlm.nih.gov/compound/124886)
- **molar mass:** 307.323 g/mol (C10H17N3O6S) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

Glutathione is a tripeptide that functions as an antioxidant. It is administered through intravenous, oral, topical, and transdermal routes. The drug is classified as an antidote and has a status of investigational or nutraceutical.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q116907](https://www.wikidata.org/wiki/Q116907), [Wikipedia](https://en.wikipedia.org/wiki/Glutathione?oldid=1374797050) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| glutathione | parent | 307.323 | C10H17N3O6S | DrugBank | [124886](https://pubchem.ncbi.nlm.nih.gov/compound/124886) | Campbell_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_lung, a_liver, a_kidney, a_slow, a_r…</sub> | [Campbell_2023_nlmixr2lib_chloroprene_mouse_pbpk](drugs/drug_glutathione/Glutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk.md) | — | nonlinear / manual (no model) | 0 | Campbell (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=glutathione).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCC2` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCC1` inhibitor/substrate | DrugBank actor |
| distribution | lung | `ABCC1` inhibitor/substrate | DrugBank actor |
| metabolism | blood | `GSTT1` unknown | DrugBank actor |
| metabolism | liver | `CYP3A4` unknown, `GSTM1` unknown, `GSTP1` unknown, `GSTT1` unknown | DrugBank actor |
| metabolism | lung | `GSTP1` unknown | DrugBank actor |
| metabolism | small intestine | `CYP3A4` unknown | DrugBank actor |
| excretion | kidney | `ABCC2` inhibitor/substrate, `ABCC4` substrate | DrugBank actor |
| excretion | liver | `ABCC2` inhibitor/substrate, `ABCC3` substrate, `ABCC4` substrate | DrugBank actor |
| excretion | small intestine | `ABCC3` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC5 (substrate), AKR1B1 (unknown), ESD (unknown), GGT1 (unknown), GLO1 (unknown), GLRX (unknown), GLRX2 (unknown), GPX1 (cofactor), GPX1 (unknown), GPX2 (cofactor), GPX3 (cofactor), GPX4 (cofactor), GPX5 (cofactor), GPX5 (unknown), GPX6 (cofactor), GPX7 (cofactor), GSR (unknown), GSS (unknown), GSTA1 (substrate), GSTA1 (unknown), GSTA2 (substrate), GSTA2 (unknown), GSTA3 (unknown), GSTA4 (unknown), GSTA5 (unknown), GSTK1 (unknown), GSTM2 (unknown), GSTM3 (unknown), GSTM4 (unknown), GSTM5 (unknown), GSTO1 (unknown), GSTO2 (unknown), GSTZ1 (unknown), HAGH (unknown), HPGDS (unknown), IMPDH1 (inhibitor), LTC4S (unknown), MGST1 (unknown), MGST2 (unknown), MGST3 (unknown), MMP9 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 23:56 | 0:03 | 1/0/0 | 0/0/0 | 0/0/0 | 4,367/184 | einfracz / qwen3.8-27b | 6 | 0/6 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 674 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arbez_2019 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanism of cysteamine in Huntington's disease models and mentions glutathione only as a failed modulation target for protection, without reporting any pharmacokinetic parameters for glutathione. |
| PGx | Arbez_2019 | not_relevant | 0 | 0 | The paper does not report any genetic variants or genotypes and investigates cysteamine, not glutathione. |
| popPK | Boros_2024 | irrelevant | 0 | 0 | This is an aquatic ecotoxicity study of triazole fungicides; glutathione appears only via glutathione S-transferase/peroxidase docking, with no PK parameters for glutathione. |
| popPK | Choi_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for busulfan, not glutathione. |
| PGx | Choi_2015 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for busulfan, not glutathione. |
| popPK | Dadkhah_2022 | irrelevant | 0 | 0 | This is a population PK study of busulfan and its metabolite sulfolane; glutathione appears only as part of the GSTA1 enzyme name (covariate), not as the subject drug, and no glutathione PK parameters are reported. |
| popPK | Fayed_2023 | irrelevant | 2 | 1 | The population PK model is for N-acetylcysteine, not glutathione; GSH is only a measured biomarker with no PK parameters reported, and no numeric GSH values appear in the evidence. |
| popPK | Im_2022 | irrelevant | 0 | 0 | The study is an ecotoxicology paper on Daphnia magna regarding BP-3 toxicity and gene expression (including GST), not a pharmacokinetic study of glutathione disposition. |
| PGx | Im_2022 | not_relevant | 0 | 0 | The study investigates the effect of temperature on toxicity and gene expression in an invertebrate (Daphnia magna), not a pharmacogenomic effect of a human gene variant on glutathione pharmacokinetics or pharmacodynamics. |
| popPK | Isbister_2001 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for paracetamol, not glutathione. |
| PGx | Isbister_2001 | not_relevant | 0 | 0 | The paper reports a paracetamol overdose in a neonate; it does not report a pharmacogenomic effect on glutathione PK/PD parameters. |
| popPK | Jang_2013 | irrelevant | 0 | 0 | The study models cardiac function variables (heart rate, flow, pressure) in a knockout mouse model and does not report pharmacokinetic parameters for glutathione. |
| PGx | Jang_2013 | not_relevant | 0 | 0 | The paper analyzes the physiological impact of a GSTP gene knockout on cardiac function parameters, not the pharmacokinetics or pharmacodynamics of glutathione as a drug or therapeutic agent. |
| popPK | Luo_2018 | irrelevant | 0 | 0 | The study analyzes the toxicokinetics of trichloroethylene and tetrachloroethylene, where glutathione acts as a conjugating agent rather than being the subject drug with its own PK parameters characterized. |
| PGx | Luo_2018 | not_relevant | 2 | 5 | The study investigates the metabolism of xenobiotics (TCE/PCE) via glutathione conjugation in different mouse strains, but it is not a pharmacogenomic study of a specific drug's PK/PD. |
| popPK | López-Mirabal_2008 | irrelevant | 0 | 0 | The paper is a review on cytosolic redox characteristics in yeast and does not report pharmacokinetic parameters (CL, V, t1/2) for glutathione as a subject drug. |
| PGx | López-Mirabal_2008 | not_relevant | 0 | 0 | The paper discusses general redox biology and genetics in yeast, not the pharmacogenomics of glutathione as a drug. |
| popPK | Mak_2004 | irrelevant | 0 | 0 | The study focuses on the antioxidant properties of 4-hydroxypropranolol, and glutathione is only mentioned as a cellular component depleted during oxidative stress, not as the subject of pharmacokinetic analysis. |
| PGx | Mak_2004 | not_relevant | 0 | 0 | The paper reports antioxidant properties of a drug metabolite in vitro but does not mention any gene variants or pharmacogenomic factors affecting PK/PD parameters. |
| popPK | Mishra_2026 | irrelevant | 0 | 0 | The paper is a PBPK/PD modeling study of clozapine, and glutathione is only mentioned as a factor in agranulocytosis risk, not as the subject drug with PK parameters. |
| PGx | Mishra_2026 | not_relevant | 1 | 2 | The study focuses on the PK/PD of clozapine, not glutathione; the mention of glutathione is limited to its status as a risk factor for agranulocytosis mediated by GST polymorphisms, not a PK/PD parameter of the drug glutathione itself. |
| popPK | Morais_2019 | irrelevant | 0 | 0 | The study focuses on the cardiovascular and antioxidant effects of diosgenin, with glutathione measured only as a biomarker of oxidative stress, not as the subject of pharmacokinetic modeling. |
| PGx | Morais_2019 | not_relevant | 0 | 0 | The study reports the pharmacodynamic effects of diosgenin on cardiovascular parameters and glutathione levels, but it does not investigate any gene variants, genotypes, or phenotypes that modify these responses. |
| popPK | Nath_2016 | irrelevant | 0 | 0 | The paper describes the mechanism of action of lonidamine and mentions glutathione only as a product of a pathway inhibited by the drug, containing no pharmacokinetic parameters for glutathione. |
| PGx | Nath_2016 | not_relevant | 0 | 0 | The paper describes the mechanism of action of lonidamine, which includes the inhibition of glutathione generation, but does not report any pharmacogenomic effects of gene variants on the PK or PD of glutathione. |
| popPK | Piraino_2025 | irrelevant | 0 | 0 | Glutathione is used only as a biomarker for radiation damage in this drug screening study, not as the subject drug for pharmacokinetic analysis. |
| PGx | Piraino_2025 | not_relevant | 0 | 0 | The paper reports drug effects on glutathione levels but does not investigate gene variants, genotypes, or phenotypes. |
| popPK | Schulz_2016 | irrelevant | 0 | 0 | The paper describes the detoxification of benzoxazolinone in maize and mentions glutathione transferases as enzymes, but does not study glutathione as a drug nor report pharmacokinetic parameters for it. |
| PGx | Schulz_2016 | not_relevant | 0 | 0 | The paper investigates plant detoxification mechanisms of benzoxazolinone in maize, involving glutathione transferases as transporters, but does not report pharmacogenomic effects on human PK/PD parameters of glutathione. |
| popPK | Xi_2024 | irrelevant | 0 | 0 | The PK parameters (CL, Vd, T1/2, bioavailability) are for N,N-dimethylaniline-heliamine (DH), a different drug; glutathione appears only as an in-silico reactivity prediction target, not as the subject drug. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | This is an in-vitro ferroptosis/vitamin E study; glutathione is only mentioned as part of the GPX4 axis and BSO mechanism, with no PK parameters for glutathione. |
| popPK | Ye_2025 | irrelevant | 0 | 0 | This is a transcriptomic (microarray) study of probiotic B240 modulating the glutathione–ROS pathway in mice; no pharmacokinetic parameters (CL, V, ka, half-life, PK model) for glutathione are reported anywhere. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of chlorogenic acid, hyperoside, and astragalin (constituents of Cuscutae Semen), while glutathione is only measured as a biomarker of oxidative stress in the liver, not as the subject drug for PK modeling. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The study does not report any gene variants, genotypes, or pharmacogenomic effects influencing the PK/PD parameters of glutathione or other compounds. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglutathione%5D&amp;body=Drug%3A%20glutathione%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glutathione%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
