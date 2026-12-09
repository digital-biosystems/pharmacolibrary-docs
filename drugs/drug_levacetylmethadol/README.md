<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07B&quot;,&quot;href&quot;:&quot;atc/N07B.md&quot;},{&quot;label&quot;:&quot;levacetylmethadol&quot;}]"></div>

# levacetylmethadol

- **generic name:** levacetylmethadol
- **ATC codes:** `N07BC03`
- **DrugBank:** [DB01227](https://go.drugbank.com/drugs/DB01227) · **PubChem:** [CID 15130](https://pubchem.ncbi.nlm.nih.gov/compound/15130)
- **molar mass:** 353.4977 g/mol (C23H31NO2) — DrugBank
- **groups:** approved, withdrawn

## About

Levacetylmethadol is a synthetic opioid used to treat opiate dependence. It is administered orally as a solution and is well absorbed by the gastrointestinal tract. The drug was withdrawn and is no longer available as an authorized product in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q411799](https://www.wikidata.org/wiki/Q411799), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levacetylmethadol | parent | 353.498 | C23H31NO2 | DrugBank | [15130](https://pubchem.ncbi.nlm.nih.gov/compound/15130) | Finkle_1982 |
| dinor-LAAM | metabolite | 325.452 | C21H27NO2 | PubChem | [170384](https://pubchem.ncbi.nlm.nih.gov/compound/170384) | Finkle_1982 |
| nor-LAAM | metabolite | 339.479 | C22H29NO2 | PubChem | [135260](https://pubchem.ncbi.nlm.nih.gov/compound/135260) | Finkle_1982 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Finkle_1982_reference](drugs/drug_levacetylmethadol/Levacetylmethadol_Finkle1982_reference.md) | — | general linear (no model) | 3 | Finkle BS et al., Plasma and urine disposition of 1-alpha…, Journal of analytical toxic… (1982) | [10.1093/jat/6.2.100](https://doi.org/10.1093/jat/6.2.100) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=levacetylmethadol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate, `CYP3A7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CHRNA3 (target), CHRNB4 (other/unknown), OPRM1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 23:23 | 0:04 | 0/1/0 | 0/0/0 | 0/0/0 | 4,454/159 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Crettol_2007.pdf` | Crettol S et al., In vitro P-glycoprotein-mediated transp…, Pharmacology (2007) | pgx | 7 | [10.1159/000107104](https://doi.org/10.1159/000107104) | [17690563](https://www.ncbi.nlm.nih.gov/pubmed/17690563) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Oda_2001.pdf` | Oda Y et al., Metabolism of methadone and levo-alpha-…, The Journal of pharmacology… (2001) | pgx | 7 |  | [11504799](https://www.ncbi.nlm.nih.gov/pubmed/11504799) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-11-23 23:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baker_2006 | irrelevant | 0 | 0 | The study evaluates the QT interval effects of buprenorphine and antiretroviral agents, mentioning levacetylmethadol only in the background as a related drug with arrhythmia risks, without providing any pharmacokinetic parameters for it. |
| PGx | Baker_2006 | not_relevant | 0 | 0 | The study investigates the effect of buprenorphine and antiretroviral drugs on the QT interval and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of levacetylmethadol. |
| popPK | Cottrill_2021 | irrelevant | 0 | 0 | The study is a pharmacogenomic profiling investigation that lists levacetylmethadol as one of 37 medications metabolized by CYP3A4/3A5, but it does not report any pharmacokinetic parameters (CL, V, half-life) for the drug. |
| PGx | Cottrill_2021 | not_relevant | 0 | 0 | The paper profiles genes involved in metabolizing levacetylmethadol to categorize patients as optimal or suboptimal metabolizers, but it does not report measured pharmacokinetic or pharmacodynamic parameter changes (e.g., AUC, pain scores specific to the genotype-drug interaction). |
| popPK | Crettol_2007 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of P-glycoprotein transport substrates, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, half-life) for levacetylmethadol. |
| PGx | Crettol_2007 | not_relevant | 2 | 1 | The paper studies in vitro P-gp transport of methadone/LAAM and its metabolites, not a specific pharmacogenomic effect on a PK/PD parameter for levacetylmethadol. |
| PGx | Finkle_1982 | not_relevant | 0 | 0 | The paper reports pharmacokinetic parameters for levacetylmethadol but does not mention any genetic variants or pharmacogenomic effects. |
| popPK | Oda_2001 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study using human liver microsomes and CYP450 enzymes, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) in vivo. |
| PGx | Oda_2001 | not_relevant | 0 | 0 | The paper characterizes the metabolic enzymes (CYP3A4/2B6) and kinetic parameters of LAAM in microsomes but does not report the effect of any specific gene variant or genotype on these parameters. |
| popPK | Oda_2001_2 | irrelevant | 0 | 0 | The study reports in vitro metabolic kinetics (Km values) for CYP3A4 enzymes, not in vivo pharmacokinetic parameters (CL, Vd, ka) for levacetylmethadol. |
| PGx | Oda_2001_2 | not_relevant | 0 | 0 | The study reports in vitro intestinal metabolism kinetics (Km, Ki) for methadone and LAAM by CYP3A4, but does not investigate specific gene variants, genotypes, or pharmacogenomic effects on pharmacokinetic parameters in vivo or in silico. |
| popPK | Xiao_2001 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of receptor binding and inhibition, not a pharmacokinetic study, and LAAM is only a structural analog comparator. |
| PGx | Xiao_2001 | not_relevant | 0 | 0 | The paper investigates nicotinic receptor pharmacology in cell lines and does not involve levacetylmethadol or pharmacogenomic effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevacetylmethadol%5D&amp;body=Drug%3A%20levacetylmethadol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levacetylmethadol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 23:23 UTC</sub>
