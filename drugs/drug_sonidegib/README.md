<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;sonidegib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sonidegib_Goel2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Goel_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sonidegib/Sonidegib_Goel2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# sonidegib

- **generic name:** sonidegib
- **ATC codes:** `L01XJ02`
- **DrugBank:** [DB09143](https://go.drugbank.com/drugs/DB09143) · **PubChem:** [CID 24775005](https://pubchem.ncbi.nlm.nih.gov/compound/24775005)
- **molar mass:** 485.507 g/mol (C26H26F3N3O3) — DrugBank

## About

Sonidegib is a Hedgehog pathway inhibitor used to treat basal-cell carcinoma of the skin. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q22075856](https://www.wikidata.org/wiki/Q22075856), [Wikipedia](https://en.wikipedia.org/wiki/Sonidegib?oldid=1372709097) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| sonidegib | parent | 485.507 | C26H26F3N3O3 | DrugBank | [24775005](https://pubchem.ncbi.nlm.nih.gov/compound/24775005) | Goel_2016 |

## Start here

> **Goel_2016_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Pooled healthy subjects (n = 85; studies A1102 + A2114) and patients with advanced solid tumors or locally-advanced/metastatic basal cell carcinoma (n = 351; studies X2101 + X1101 + A2201)., n = 436. [Run it in the simulator](drugs/drug_sonidegib/Sonidegib_Goel2016_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_sonidegib/Sonidegib_Goel2016_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Goel_2016_nlmixr2lib](drugs/drug_sonidegib/Sonidegib_Goel2016_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Goel V et al., Population pharmacokinetics of sonidegi…, Cancer chemotherapy and pha… (2016) | [10.1007/s00280-016-2982-1](https://doi.org/10.1007/s00280-016-2982-1) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=sonidegib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` inhibitor | not captured |
| distribution | blood-brain barrier | `ABCG2` inhibitor | not captured |
| distribution | mammary gland | `ABCG2` inhibitor | not captured |
| distribution | testis | `ABCG2` inhibitor | not captured |
| metabolism | kidney | `CYP3A5` substrate | not captured |
| metabolism | liver | `CYP2B6` inhibitor, `CYP2C9` inhibitor, `CYP3A4` substrate, `CYP3A5` substrate | not captured |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | not captured |
| excretion | liver | `ABCG2` inhibitor | not captured |

<sub>Actors without a tissue in the table: SMO (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 21:41 | 0:10 | 1/0/0 | 0/0/0 | 0/0/0 | 6,104/266 | einfracz / qwen3.8-27b | 1 | 1/0 | 0/1 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Deng_2018.pdf` | Deng J et al., To Take or Not to Take With Meals? Unra…, Clinical pharmacology in dr… (2018) | popPK | 5 | [10.1002/cpdd.416](https://doi.org/10.1002/cpdd.416) | [29197167](https://pubmed.ncbi.nlm.nih.gov/29197167) | The paper discusses sonidegib in a case study regarding food effects but does not provide the specific numeric population pharmacokinetic parameter values (CL, V, etc.) in the extracted evidence. |

<sub>queue written 2026-10-06 21:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Deng_2018 | irrelevant | 5 | 0 | The paper discusses sonidegib in a case study regarding food effects but does not provide the specific numeric population pharmacokinetic parameter values (CL, V, etc.) in the extracted evidence. |
| popPK | Goel_2016 | irrelevant | 1 | 0 | The provided evidence consists of garbled characters and a fragment of a figure caption that lacks any readable text, context, or quantitative pharmacokinetic parameters for sonidegib. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The paper is an exposure-response analysis using plasma concentration data (Cmin, Cmax, AUC) for efficacy and safety, but it does not report quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, t1/2) or a compartmental/population-PK model. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsonidegib%5D&amp;body=Drug%3A%20sonidegib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sonidegib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
