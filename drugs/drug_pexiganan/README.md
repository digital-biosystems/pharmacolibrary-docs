<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pexiganan&quot;}]"></div>

# Pexiganan

- **generic name:** Pexiganan
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16293](https://go.drugbank.com/drugs/DB16293) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Antunes_2024_bacterial_growth_rate](drugs/drug_pexiganan/pd_Antunes_2024_bacterial_growth_rate.md) | bacterial growth rate ← Pexiganan · direct sigmoid Emax (Hill) effect | — | Antunes B et al., The evolution of antimicrobial peptide…, PLoS biology (2024) | [10.1371/journal.pbio.3002692](https://doi.org/10.1371/journal.pbio.3002692) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [El_2020_bacterial_net_growth_rate](drugs/drug_pexiganan/pd_El_2020_bacterial_net_growth_rate.md) | bacterial net growth rate ← pexiganan · direct sigmoid Emax (Hill) effect | — | El Shazely B et al., Resistance Evolution Against Antimicrob…, Frontiers in microbiology (2020) | [10.3389/fmicb.2020.00103](https://doi.org/10.3389/fmicb.2020.00103) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 16:56 | 8:07 | 0/0/0 | 2/0/0 | 0/0/0 | 227,151/8,875 | einfracz / qwen3.8-27b | 7 | 3/4 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alharthi_2023 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial synergy study where pexiganan is used as a comparator antimicrobial peptide, not a pharmacokinetic study of pexiganan. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of bacterial persister formation using pexiganan as an antimicrobial agent, not a pharmacokinetic study of pexiganan's disposition in a host. |
| popPK | Amer_2025 | irrelevant | 0 | 0 | The paper is a review on peptide delivery strategies and only lists pexiganan in a table of peptide therapeutics without reporting any pharmacokinetic parameters. |
| popPK | Antunes_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on antimicrobial resistance evolution in Pseudomonas aeruginosa, reporting MICs and pharmacodynamic parameters, not pharmacokinetic disposition parameters for pexiganan. |
| popPK | El_2020 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (resistance evolution, MIC, Hill coefficient) of pexiganan against Staphylococcus aureus in vitro, not its pharmacokinetics (disposition parameters like CL, V, ka). |
| PGx | El_2020 | not_relevant | 0 | 0 | The paper investigates bacterial resistance evolution and pharmacodynamics in Staphylococcus aureus, not human pharmacogenomics or host genetic variants affecting pexiganan PK/PD. |
| popPK | Ghazvini_2024 | irrelevant | 0 | 0 | The study is an in vitro/efficacy evaluation of pexiganan formulations against H. pylori and does not report pharmacokinetic parameters. |
| popPK | Jepson_2016 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study measuring MIC and growth curves of E. coli, not a pharmacokinetic study reporting disposition parameters for pexiganan. |
| popPK | Muetter_2026 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on bacterial population dynamics and antimicrobial resistance, not a pharmacokinetic study of pexiganan in a host organism. |
| popPK | Sardar_2026 | irrelevant | 0 | 0 | The paper is a review on artificial intelligence in antimicrobial resistance and contains no pharmacokinetic data for pexiganan. |
| PGx | Yılmaz_2026 | not_relevant | 0 | 0 | The paper evaluates phage-antimicrobial synergy in vitro and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study comparing antibacterial and hemolytic activities, not a pharmacokinetic study, and pexiganan is used only as a comparator. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The study focuses on the antimicrobial efficacy and gastric mucoadhesive efficiency of pexiganan, not on its pharmacokinetic disposition parameters (CL, V, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpexiganan%5D&amp;body=Drug%3A%20pexiganan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pexiganan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
