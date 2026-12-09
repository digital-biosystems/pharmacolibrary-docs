<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07C&quot;,&quot;href&quot;:&quot;atc/N07C.md&quot;},{&quot;label&quot;:&quot;cinnarizine&quot;}]"></div>

# cinnarizine

- **generic name:** cinnarizine
- **ATC codes:** `N07CA02`
- **DrugBank:** [DB00568](https://go.drugbank.com/drugs/DB00568) · **PubChem:** [CID 2761](https://pubchem.ncbi.nlm.nih.gov/compound/2761)
- **molar mass:** 368.524 g/mol (C26H28N2) — DrugBank
- **groups:** approved, investigational

## About

Cinnarizine is a calcium channel blocker and antihistamine prescribed for nausea, vomiting, vertigo, and Ménière's disease. It is administered orally in forms such as tablets, capsules, and liquids.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q775073](https://www.wikidata.org/wiki/Q775073), [Wikipedia](https://en.wikipedia.org/wiki/Cinnarizine?oldid=1375073475) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Lemes_2025_L1_viability](drugs/drug_cinnarizine/pd_Lemes_2025_L1_viability.md) | A. cantonensis L1 larval viability ← cinnarizine · direct sigmoid Emax (Hill) effect | — | Lemes BL et al., Structural Exploitation of Cinnarizine…, ACS infectious diseases (2025) | [10.1021/acsinfecdis.5c00634](https://doi.org/10.1021/acsinfecdis.5c00634) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Lemes_2025_L3_viability](drugs/drug_cinnarizine/pd_Lemes_2025_L3_viability.md) | A. cantonensis L3 larval viability ← cinnarizine · direct sigmoid Emax (Hill) effect | — | Lemes BL et al., Structural Exploitation of Cinnarizine…, ACS infectious diseases (2025) | [10.1021/acsinfecdis.5c00634](https://doi.org/10.1021/acsinfecdis.5c00634) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Roquini_2024_Larval_motility_of_A_cantonensis_L1_viability](drugs/drug_cinnarizine/pd_Roquini_2024_Larval_motility_of_A_cantonensis_L1_viability.md) | Larval motility of A. cantonensis L1 (viability) ← cinnarizine · direct sigmoid Emax (Hill) effect | — | Roquini DB et al., Antihistamines H, ACS omega (2024) | [10.1021/acsomega.4c04773](https://doi.org/10.1021/acsomega.4c04773) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cinnarizine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` regulator | DrugBank actor |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `CYP2A6` substrate, `CYP2B6` substrate, `CYP2C9` substrate, `CYP2D6` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | lung | `CYP1A1` substrate | DrugBank actor |
| metabolism | small intestine | `CYP1A1` substrate, `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CACNA1C (inhibitor), CACNA1D (inhibitor), CACNA1F (inhibitor), CACNA1G (inhibitor), CACNA1H (inhibitor), CACNA1I (inhibitor), CACNA1S (inhibitor), CHRM1 (binder), DRD1 (binder), DRD2 (other/unknown), HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 20:17 | 0:03 | 0/0/0 | 3/0/0 | 0/0/0 | 3,945/163 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Castillo_1989 | irrelevant | 0 | 0 | The paper studies receptor binding in bovine adrenomedullary membranes and is not a pharmacokinetic study of cinnarizine. |
| PGx | Castillo_1989 | not_relevant | 0 | 0 | The paper reports in vitro binding properties of PN200-110 and ouabain in bovine cells and does not involve human pharmacogenomics, genetic variants, or pharmacokinetic parameters for cinnarizine. |
| popPK | Castro_2025 | irrelevant | 0 | 0 | The study focuses on the antischistosomal efficacy of clocinizine (an analogue) and cinnarizine, reporting only qualitative pharmacokinetic properties or literature references for cinnarizine without original quantitative PK parameters. |
| PGx | Castro_2025 | not_relevant | 0 | 0 | The paper investigates the antiparasitic efficacy and synthesis of clocinizine, a cinnarizine analogue, but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Lawson_1989 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study on rat aortic contractions where cinnarizine is used as a mechanism probe, containing no pharmacokinetic data. |
| PGx | Lawson_1989 | not_relevant | 0 | 0 | The paper is a pharmacology study on rat aorta and does not report any pharmacogenomic effects on the PK or PD of cinnarizine. |
| popPK | Lawson_1989_2 | irrelevant | 0 | 0 | This is a pharmacodynamic study on rat aortic rings investigating calcium channel mechanisms, not a pharmacokinetic study for cinnarizine. |
| PGx | Lawson_1989_2 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of cinnarizine on calcium channels in rat aortic rings and does not report any pharmacogenomic effects or gene variants. |
| popPK | Lawson_1992 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on rat aortic contractions where cinnarizine is used only as a comparative antagonist, not as the subject of pharmacokinetic analysis. |
| PGx | Lawson_1992 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of cinnarizine on aortic contractions but does not examine any genetic variants or pharmacogenomic factors. |
| popPK | Lemes_2025 | irrelevant | 0 | 0 | This is a medicinal chemistry/anthelmintic SAR study of cinnarizine analogues with in vitro EC50 values; no pharmacokinetic parameters (CL, V, ka, half-life, PK model) for cinnarizine are reported. |
| popPK | Li_2010 | relevant | 10 | 2 | The study reports quantitative PK parameters (CL, V, T1/2) for cinnarizine in dogs, but the abstract lacks the specific numeric values and they are not listed in the provided evidence. |
| PGx | Li_2010 | not_relevant | 0 | 0 | The study investigates the effect of route of administration on pharmacokinetics in dogs and does not report any gene variants, genotypes, or phenotypes. |
| popPK | Roquini_2024 | irrelevant | 0 | 0 | In vitro anthelmintic screening study; cinnarizine is only a tested compound with EC50 values, no PK disposition parameters (CL, V, ka, half-life) reported. |
| popPK | Siqueira_2019 | irrelevant | 0 | 0 | The study is an in vitro lipolysis model assessing drug solubilization and does not report pharmacokinetic parameters (CL, V, ka) for cinnarizine. |
| PGx | Siqueira_2019 | not_relevant | 0 | 0 | The study focuses on the effect of SNEDDS formulation composition on the in vitro solubilization of cinnarizine and does not investigate pharmacogenomic effects. |
| popPK | Spedding_1982 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study assessing calcium antagonist effects in guinea-pig smooth muscle and contains no pharmacokinetic parameters for cinnarizine. |
| PGx | Spedding_1982 | not_relevant | 0 | 0 | The paper describes in vitro pharmacology of cinnarizine and other drugs but contains no human genetic or pharmacogenomic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcinnarizine%5D&amp;body=Drug%3A%20cinnarizine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cinnarizine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
