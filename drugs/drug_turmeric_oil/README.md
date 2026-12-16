<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turmeric oil&quot;}]"></div>

# Turmeric oil

- **generic name:** Turmeric oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14692](https://go.drugbank.com/drugs/DB14692) · **PubChem:** none

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| germacrone | metabolite | 218.34 | C15H22O | PubChem | [6436348](https://pubchem.ncbi.nlm.nih.gov/compound/6436348) | Li_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: C9 clearance/volume outside the adult human window — check the species, the rou…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Li_2013_reference](drugs/drug_turmeric_oil/TurmericOil_Li2013_reference.md) | — | 1-compartment (no model) | 6 | Li YY et al., [Study on effect of Hypericum perforatu…, Zhongguo Zhong yao za zhi =… (2013) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 17:56 | 6:13 | 1/0/0 | 0/0/0 | 0/0/0 | 155,364/13,265 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 23 matched, 23 returned
- **screened:** 6  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2013.pdf` | Li YY et al., [Study on effect of Hypericum perforatu…, Zhongguo Zhong yao za zhi =… (2013) | popPK | 10 |  | [23847963](https://pubmed.ncbi.nlm.nih.gov/23847963) | The paper reports quantitative PK parameters (CL, Vd, Ka, t1/2) for turmeric oil (ZTO) in rabbits. |
| `Peng_2014.pdf` | Peng Y et al., A validated LC-MS/MS assay for the quan…, Biomedical chromatography :… (2014) | popPK | 9 | [10.1002/bmc.3175](https://doi.org/10.1002/bmc.3175) | [24782363](https://pubmed.ncbi.nlm.nih.gov/24782363) | The paper describes a pharmacokinetic study of curdione (a component/metabolite of turmeric oil) in rabbits, but the specific numeric PK parameters (CL, V, ka, etc.) are not provided in the abstract/evidence, only method validation details. |
| `You_2005.pdf` | You J et al., A HPLC method for the analysis of germa…, Journal of chromatography.… (2005) | popPK | 9 | [10.1016/j.jchromb.2005.06.032](https://doi.org/10.1016/j.jchromb.2005.06.032) | [16029964](https://pubmed.ncbi.nlm.nih.gov/16029964) | The study reports the pharmacokinetic parameters of germacrone (a major component) after administration of zedoary turmeric oil in rabbits, but specific numeric values are not provided in the text. |
| `Zhang_2007.pdf` | Zhang R et al., [Determination of curcumol in plasma by…, Yao xue xue bao = Acta phar… (2007) | popPK | 9 |  | [18050741](https://pubmed.ncbi.nlm.nih.gov/18050741) | The paper reports quantitative PK parameters (T1/2, AUC, MRT, CL, Vd) and a three-compartment model for curcumol, identified as the main ingredient of turmeric oil fat emulsion, in Beagle dogs. |

<sub>queue written 2026-12-12 17:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | More_2020 | irrelevant | 2 | 1 | The study models the pharmacokinetics of the active compound curcumin (and ex-vivo permeation of curcumin), not the turmeric oil vehicle itself, which is the required subject drug. |
| popPK | More_2023 | irrelevant | 1 | 0 | The study focuses on curcumin (a constituent) loaded in turmeric oil and reports only fold-improvements in bioavailability rather than standard PK parameters (CL, V, ka) for turmeric oil itself. |
| popPK | Orellana-Paucar_2022 | irrelevant | 2 | 0 | The paper is a literature review summarizing existing studies rather than reporting original quantitative pharmacokinetic parameter values for turmeric oil. |
| popPK | Peng_2014 | relevant | 9 | 2 | The paper describes a pharmacokinetic study of curdione (a component/metabolite of turmeric oil) in rabbits, but the specific numeric PK parameters (CL, V, ka, etc.) are not provided in the abstract/evidence, only method validation details. |
| popPK | Rodkvamtook_2012 | irrelevant | 0 | 0 | The paper is a toxicological/entomological study evaluating the repellent efficacy of turmeric oil against chiggers, not a pharmacokinetic study. |
| popPK | Yang_2010 | irrelevant | 2 | 8 | The study evaluates zedoary turmeric oil (Curcuma zedoaria), which is a distinct botanical species and chemical entity from common turmeric oil (Curcuma longa), and the provided text does not specify the animal species used for the plasma clearance measurements. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on formulation development and antifungal efficacy (MIC, time-kill, mouse model) rather than pharmacokinetic disposition parameters (CL, V, half-life) for turmeric oil. |
| popPK | You_2005 | relevant | 9 | 3 | The study reports the pharmacokinetic parameters of germacrone (a major component) after administration of zedoary turmeric oil in rabbits, but specific numeric values are not provided in the text. |
| popPK | Zheng_2021 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antiviral mechanisms (IFN-β signaling) and cytotoxicity, containing no pharmacokinetic parameters (CL, V, ka, t1/2). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturmeric_oil%5D&amp;body=Drug%3A%20turmeric_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turmeric_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 17:55 UTC</sub>
