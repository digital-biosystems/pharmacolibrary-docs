<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;5-Oxo-L-Norleucine&quot;}]"></div>

# 5-Oxo-L-Norleucine

- **generic name:** 5-Oxo-L-Norleucine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04296](https://go.drugbank.com/drugs/DB04296) · **PubChem:** [CID 5289072](https://pubchem.ncbi.nlm.nih.gov/compound/5289072)
- **molar mass:** 145.1564 g/mol (C6H11NO3) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span> | [Crosby_2015_CyQUANT](drugs/drug_5_oxo_l_norleucine/pd_Crosby_2015_CyQUANT.md) | Cell proliferation ← 6-diazo-5-oxo-l-norleucine · direct sigmoid Emax (Hill) effect | — | Crosby HA et al., Evaluating the Toxicity of the Analgesi…, MOJ toxicology (2015) | [10.15406/mojt.2015.01.00005](https://doi.org/10.15406/mojt.2015.01.00005) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span> | [Crosby_2015_PrestoBlue](drugs/drug_5_oxo_l_norleucine/pd_Crosby_2015_PrestoBlue.md) | Cell proliferation ← 6-diazo-5-oxo-l-norleucine · direct sigmoid Emax (Hill) effect | — | Crosby HA et al., Evaluating the Toxicity of the Analgesi…, MOJ toxicology (2015) | [10.15406/mojt.2015.01.00005](https://doi.org/10.15406/mojt.2015.01.00005) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:10 | 6:41 | 0/0/0 | 2/0/0 | 0/0/0 | 198,493/6,738 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 38 matched, 36 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sullivan_1988.pdf` | Sullivan MP et al., Pharmacokinetic and phase I study of in…, Cancer chemotherapy and pha… (1988) | popPK | 10 | [10.1007/BF00262746](https://doi.org/10.1007/BF00262746) | [3342470](https://pubmed.ncbi.nlm.nih.gov/3342470) | The study reports quantitative PK parameters (t1/2, Vss, Cl) for DON (6-diazo-5-oxo-L-norleucine) in children, but specific numeric values for clearance and volume are not explicitly listed in the provided text, only the half-life (3 h) and qualitative comparisons. |
| `Riggle_2026.pdf` | Riggle BA et al., Safety, Tolerability, and Pharmacokinet…, The Journal of infectious d… (2026) | popPK | 9 | [10.1093/infdis/jiag121](https://doi.org/10.1093/infdis/jiag121) | [41748157](https://pubmed.ncbi.nlm.nih.gov/41748157) | The study reports PK for the subject drug (6-diazo-5-oxo-L-norleucine) in humans, but only provides a range for terminal half-life (1.7-4.1 h) without specific clearance, volume, or compartmental model parameters in the provided text. |
| `Li_2016.pdf` | Li L et al., Monitoring γ-glutamyl transpeptidase ac…, Biosensors & bioelectronics (2016) | pd | 4 | [10.1016/j.bios.2016.03.021](https://doi.org/10.1016/j.bios.2016.03.021) | [26995285](https://www.ncbi.nlm.nih.gov/pubmed/26995285) | metadata signals extractable PD data (IC50) |
| `Shimada_2023.pdf` | Shimada A et al., GABase and glutaminase inhibitory activ…, Zeitschrift fur Naturforsch… (2023) | pd | 4 | [10.1515/znc-2023-0047](https://doi.org/10.1515/znc-2023-0047) | [37535009](https://www.ncbi.nlm.nih.gov/pubmed/37535009) | metadata signals extractable PD data (IC50) |
| `Shimada_2024.pdf` | Shimada A et al., Robustanic acid as a glutaminase and Na…, Zeitschrift fur Naturforsch… (2024) | pd | 4 | [10.1515/znc-2024-0071](https://doi.org/10.1515/znc-2024-0071) | [38953524](https://www.ncbi.nlm.nih.gov/pubmed/38953524) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baxter_2017 | irrelevant | 0 | 0 | The study investigates the immunological effects of 5-oxo-L-norleucine (DON) in a viral infection model and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Flury_2024 | irrelevant | 0 | 0 | The paper focuses on the design and biological activity of SARS-CoV-2 inhibitors (peptidomimetics) and does not report pharmacokinetic parameters for 5_oxo_l_norleucine. |
| popPK | He_2022 | irrelevant | 0 | 0 | The paper studies sevoflurane pharmacodynamics in mice, and 5-oxo-L-norleucine is used only as a pharmacological inhibitor, not as the subject of a pharmacokinetic study. |
| popPK | Manivannan_2016 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and neuroprotective effects of DON in a viral infection model, not its pharmacokinetic disposition parameters. |
| popPK | Molina_1995 | irrelevant | 0 | 0 | The paper studies glutamine transport in mitochondria and mentions 6-diazo-5-oxo-L-norleucine only as an ineffective inhibitor, not as a subject of pharmacokinetic analysis. |
| popPK | Nampota-Nkomba_2024 | irrelevant | 0 | 0 | The paper is a study protocol for a clinical trial of 6-diazo-5-oxo-L-norleucine (DON), which is a different chemical entity from 5-oxo-L-norleucine, and it does not report any quantitative pharmacokinetic parameter values. |
| popPK | Newcomb_1997 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on glutamate production in neuronal cultures where 5-oxo-L-norleucine is used only as an inhibitor, not as the subject of pharmacokinetic analysis. |
| popPK | Novotná_2023 | irrelevant | 2 | 2 | The study reports pharmacokinetic parameters (AUC, Cmax) for the prodrug P11 and its released active metabolite DON (6-diazo-5-oxo-l-norleucine), but does not report compartmental PK parameters (CL, V, ka) for 5-oxo-l-norleucine itself, which is a distinct chemical entity. |
| popPK | Potter_2015 | irrelevant | 0 | 0 | The study is a mechanistic/behavioral analysis of neurocognitive sequelae in mice, not a pharmacokinetic study reporting quantitative disposition parameters for 5-oxo-L-norleucine. |
| popPK | Powis_1983 | irrelevant | 0 | 0 | The paper is a review discussing dose-dependent metabolism of various anticancer drugs, and 5-oxo-L-norleucine is only mentioned in passing without any quantitative pharmacokinetic parameters or specific study data. |
| popPK | Riggle_2026 | relevant | 9 | 2 | The study reports PK for the subject drug (6-diazo-5-oxo-L-norleucine) in humans, but only provides a range for terminal half-life (1.7-4.1 h) without specific clearance, volume, or compartmental model parameters in the provided text. |
| popPK | Schcolnik-Cabrera_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of metabolic inhibition and gene expression in cancer cells, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for 5-oxo-L-norleucine. |
| popPK | Sullivan_1988 | relevant | 10 | 4 | The study reports quantitative PK parameters (t1/2, Vss, Cl) for DON (6-diazo-5-oxo-L-norleucine) in children, but specific numeric values for clearance and volume are not explicitly listed in the provided text, only the half-life (3 h) and qualitative comparisons. |
| popPK | unknown_2026 | irrelevant | 0 | 0 | no_text gate: only 173 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B5_oxo_l_norleucine%5D&amp;body=Drug%3A%205_oxo_l_norleucine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_5_oxo_l_norleucine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
