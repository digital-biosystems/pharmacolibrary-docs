<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Salix alba bark&quot;}]"></div>

# Salix alba bark

- **generic name:** Salix alba bark
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14274](https://go.drugbank.com/drugs/DB14274) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Mehrbod_2021_HA](drugs/drug_salix_alba_bark/pd_Mehrbod_2021_HA.md) | viral titer biomarker turnover ← Salix alba crude extract | — | Mehrbod P et al., Potential antiviral effects of some nat…, BMC complementary medicine… (2021) | [10.1186/s12906-021-03423-x](https://doi.org/10.1186/s12906-021-03423-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 03:48 | 6:35 | 0/0/0 | 1/0/0 | 0/0/0 | 186,835/4,194 | einfracz / qwen3.8-27b | 8 | 1/7 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 14 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aleman_2023 | irrelevant | 0 | 0 | The paper focuses on the phytochemical characterization and in vitro biological activities (antioxidant, antibacterial, anti-inflammatory) of Salix alba bark extracts, containing no pharmacokinetic or pharmacodynamic data in vivo. |
| popPK | Amel_2018 | irrelevant | 0 | 0 | The study is a mechanistic/antioxidant assay in rabbits measuring oxidative stress markers (MDA, GSH, etc.) rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Basudan_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antibacterial activity and in silico ADMET prediction, not in vivo pharmacokinetic parameter estimation for salix_alba_bark. |
| popPK | Bolatkyzy_2025 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and pharmacological potential of medicinal plants for dermatological conditions, not a pharmacokinetic study for salix_alba_bark. |
| popPK | Gandhi_2023 | irrelevant | 0 | 0 | The paper reports in vitro phytochemical and biological activity analyses of Salix alba parts, containing no pharmacokinetic data. |
| popPK | Jazayeri_2014 | irrelevant | 0 | 0 | The study is an in-vitro screening for anticholinesterase activity and does not report any pharmacokinetic parameters for Salix alba bark. |
| popPK | Mazzari_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of herbal extracts on CYP3A4, P-gp, and glutathione levels, reporting no population or compartmental pharmacokinetic parameters (CL, V, ka) for Salix alba bark. |
| PGx | Mazzari_2022 | not_relevant | 0 | 0 | The study investigates the in vitro effects of Salix alba extracts on CYP3A4, GSH, and P-gp, but does not report any genetic variants, genotypes, or phenotypes influencing these parameters (i.e., no pharmacogenomic analysis). |
| popPK | Mehrbod_2021 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral efficacy and cytotoxicity (EC50, CC50) of Salix alba extracts, but contains no pharmacokinetic disposition parameters. |
| popPK | Moussallem_2026 | irrelevant | 0 | 0 | The paper is a clinical study on wound healing and does not report any pharmacokinetic parameters for salix_alba_bark. |
| popPK | Pasero_2010 | irrelevant | 0 | 0 | The paper is a historical review of the discovery and use of aspirin and willow bark, containing no original pharmacokinetic data or quantitative disposition parameters. |
| popPK | Taheri_2011 | irrelevant | 0 | 0 | The paper is a general review on herbs in dentistry and does not contain any pharmacokinetic data or quantitative disposition parameters for Salix alba bark. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsalix_alba_bark%5D&amp;body=Drug%3A%20salix_alba_bark%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_salix_alba_bark%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
