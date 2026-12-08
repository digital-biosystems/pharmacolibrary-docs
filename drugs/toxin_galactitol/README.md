<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Galactitol&quot;}]"></div>

# Galactitol

- **generic name:** Galactitol
- **T3DB:** [T3D4349](http://www.t3db.ca/toxins/T3D4349) · **PubChem:** [CID 11850](https://pubchem.ncbi.nlm.nih.gov/compound/11850)

## About

Galactitol is a naturally occurring product of plants obtained following reduction of galactose. It appears as a white crystalline powder with a slight sweet taste. It may form in excess in the lens of the eye in galactosemias a deficiency of galactokinase.

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.
- **Mechanism of toxicity:** Accumulation of galactitol in the body has been shown to be toxic. Accumulation of galactitol in the lens causes the osmotic phenomena and results in cataract formation. …
- **Health effects:** Chronically high levels of galactitol are associated with at least 2 inborn errors of metabolism including: Galactosemia and Galactosemia type II.
- **Detected in:** amniotic fluid, blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4349">T3DB T3D4349</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 608-66-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:16813">ChEBI 16813</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:35 | 12:13 | 0/0/0 | 0/0/0 | 0/0/0 | 114,960/28,985 | openai / gpt-6-luna | 9 | 0/9 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 30 matched, 29 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zuo_2026.pdf` | Zuo F et al., Determination of fifteen compounds in r…, Journal of pharmaceutical a… (2026) | popPK | 9 | [10.1016/j.jpba.2026.117358](https://doi.org/10.1016/j.jpba.2026.117358) | [41547184](https://pubmed.ncbi.nlm.nih.gov/41547184) | Dulcitol (galactitol) is included in the rat pharmacokinetic study, but no numeric values are provided in the evidence. |

<sub>queue written 2026-12-07 06:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Almenabawy_2024 | not_relevant | 0 | 0 | The paper does not report a gene-variant effect on a pharmacokinetic or pharmacodynamic parameter of galactitol. |
| PGx | Ambrose_2025 | not_relevant | 0 | 1 | The paper notes elevated urine galactitol during D-galactose therapy, but does not report a pharmacogenomic effect on a galactitol PK or PD parameter. |
| popPK | Bank_1989 | irrelevant | 0 | 0 | The rat study measures renal hemodynamics, not quantitative toxicokinetic parameters for galactitol. |
| PGx | Berry_1997 | not_relevant | 0 | 0 | The paper compares galactose metabolism across GALT genotypes but does not report a pharmacokinetic or pharmacodynamic parameter for galactitol. |
| PGx | Cuthbert_2008 | not_relevant | 0 | 0 | The paper describes diagnostic assays for galactitol and inherited galactose-metabolism disorders, not a pharmacogenomic effect on a galactitol PK or PD parameter. |
| popPK | Dvornik_1994 | irrelevant | 0 | 0 | The kinetic parameter is tolrestat’s half-life; galactitol is only an AR-inhibition response measure. |
| PGx | Fantur_2012 | not_relevant | 0 | 0 | The paper studies β-galactosidase genotype-dependent responses to chaperone compounds, not pharmacokinetic or pharmacodynamic parameters of galactitol. |
| popPK | Fónagy_1981 | irrelevant | 0 | 0 | The paper reports effects on RNA synthesis, not quantitative toxicokinetic parameters for galactitol. |
| PGx | Harrison_2024 | not_relevant | 0 | 0 | The paper studies yeast growth and metabolism on galactitol, not a gene-variant effect on a drug’s pharmacokinetic or pharmacodynamic parameter. |
| PGx | Haskovic_2018 | not_relevant | 0 | 0 | The study reports urinary galactitol after arginine in p.Q188R homozygotes, but does not assess a genotype effect on a pharmacokinetic or pharmacodynamic parameter of galactitol. |
| popPK | Hayashi_2021 | irrelevant | 1 | 0 | Galactitol (dulcitol) is screened as a cryoprotectant, but no toxicokinetic parameters or numeric values are reported. |
| PGx | Jee_2022 | not_relevant | 0 | 0 | The paper studies genetic associations with cataract risk, not genotype effects on a pharmacokinetic or pharmacodynamic parameter of galactitol. |
| popPK | Kanamaru_1993 | irrelevant | 0 | 0 | The kinetic values are for FK366, while galactitol is not reported as a subject substance. |
| popPK | Lorentz_1987 | irrelevant | 1 | 0 | Kidney-cortex galactitol is reported as fourfold increased, but no toxicokinetic parameter or time course is provided. |
| popPK | Lou_1996 | irrelevant | 0 | 0 | Dulcitol (galactitol) is mentioned only as a biochemical outcome; no numeric toxicokinetic parameters are provided. |
| PGx | Munns_2016 | not_relevant | 0 | 0 | The paper reports bacterial galactitol utilization differences, not a gene-variant effect on a pharmacokinetic or pharmacodynamic parameter of a drug. |
| PGx | Palmieri_1999 | not_relevant | 0 | 0 | GALT genotypes are associated with galactitol levels and urinary excretion, but galactitol is an endogenous metabolite, not a drug with a reported pharmacokinetic or pharmacodynamic parameter. |
| popPK | Perfetti_2024 | irrelevant | 1 | 1 | Govorestat PK is modeled, while galactitol is reported only as percentage changes, not disposition kinetics. |
| PGx | Rubio-Gozalbo_2021 | not_relevant | 0 | 0 | The paper reports elevated urinary galactitol in GALK1 deficiency but does not quantify a genotype-specific effect on a pharmacokinetic or pharmacodynamic parameter. |
| PGx | Schadewaldt_2014 | not_relevant | 0 | 0 | The study assesses endogenous galactose release by GALT genotype, not a pharmacokinetic or pharmacodynamic parameter of galactitol. |
| popPK | Simas-Tosin_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Vionnet_2019 | not_relevant | 0 | 7 | Lactase-persistence genotype is associated with postprandial galactitol after lactose intake, but this is a dietary metabolism study, not a pharmacogenomic effect on a drug’s PK or PD parameter. |
| PGx | Wehrli_2002 | not_relevant | 1 | 8 | Galactitol formation was not significantly different from normal cells, and no genotype-associated change in a galactitol parameter is reported. |
| popPK | Williams_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Wortmann_2020 | not_relevant | 0 | 0 | TKFC variants are associated with mildly elevated urinary galactitol, but no pharmacokinetic or pharmacodynamic parameter of galactitol is reported. |
| popPK | Zhao_2024 | irrelevant | 0 | 10 | Galactitol levels are quantified during tomato-juice fermentation, but no toxicokinetic parameter is reported. |
| popPK | Zuo_2026 | relevant | 9 | 0 | Dulcitol (galactitol) is included in the rat pharmacokinetic study, but no numeric values are provided in the evidence. |
| PGx | van_2025 | not_relevant | 0 | 0 | The paper reports galactitol excretion in GALM deficiency, not a pharmacogenomic effect on a pharmacokinetic or pharmacodynamic parameter of galactitol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgalactitol%5D&amp;body=Drug%3A%20galactitol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_galactitol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
