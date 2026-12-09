<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05B&quot;,&quot;href&quot;:&quot;atc/N05B.md&quot;},{&quot;label&quot;:&quot;pinazepam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pinazepam_Pacifici1983v2_reference&quot;,&quot;label&quot;:&quot;Pacifici_1983_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pinazepam/Pinazepam_Pacifici1983v2_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# pinazepam

- **generic name:** pinazepam
- **ATC codes:** `N05BA14`
- **DrugBank:** [DB13335](https://go.drugbank.com/drugs/DB13335) · **PubChem:** none
- **molar mass:** 308.762 g/mol (C18H13ClN2O) — DrugBank
- **groups:** investigational

## About

Pinazepam is a benzodiazepine derivative used to treat anxiety. It is administered orally in capsule form and is rapidly absorbed. Pinazepam is classified as an investigational drug.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7194856](https://www.wikidata.org/wiki/Q7194856), [Wikipedia](https://en.wikipedia.org/wiki/Pinazepam?oldid=1383527321) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pinazepam | parent | 308.762 | C18H13ClN2O | DrugBank | — | Pacifici_1983, Pacifici_1983_2 |
| N-desmethyldiazepam | metabolite | 270.716 | C15H11ClN2O | PubChem | [2997](https://pubchem.ncbi.nlm.nih.gov/compound/2997) | Pacifici_1983_2 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Pacifici_1983_reference](drugs/drug_pinazepam/Pinazepam_Pacifici1983_reference.md) | — | 1-compartment (no model) | 2 | Pacifici GM et al., Pharmacokinetics of pinazepam in health…, International journal of cl… (1983) | — |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Pacifici_1983_2_reference](drugs/drug_pinazepam/Pinazepam_Pacifici1983v2_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Pacifici GM et al., Disposition, distribution, plasma prote…, European journal of drug me… (1983) | [10.1007/BF03188750](https://doi.org/10.1007/BF03188750) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pinazepam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: GABRA1 (positive allosteric modulator), GABRA1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 04:39 | 2:01 | 0/2/0 | 0/0/0 | 0/0/0 | 17,350/7,034 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pacifici_1983_2.pdf` | Pacifici GM et al., Disposition, distribution, plasma prote…, European journal of drug me… (1983) | popPK | 10 | [10.1007/BF03188750](https://doi.org/10.1007/BF03188750) | [6418547](https://pubmed.ncbi.nlm.nih.gov/6418547) | The text explicitly reports quantitative pharmacokinetic parameters for pinazepam in rats, including volume of distribution (1315 ml) and clearance (7.23 ml/min). |

<sub>queue written 2026-11-24 04:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Boselli_1977 | irrelevant | 0 | 0 | no_text gate: only 49 chars of text extracted (&lt; 400) |
| PGx | Boselli_1977 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of pinazepam in rats and does not report any effects of gene variants, genotypes, or phenotypes on PK/PD parameters. |
| popPK | Dinis-Oliveira_2017 | irrelevant | 0 | 0 | This is a review article focusing on the metabolism of oxazepam; pinazepam is only mentioned as a precursor drug without original quantitative PK parameters provided in the text. |
| PGx | Dinis-Oliveira_2017 | not_relevant | 0 | 0 | The paper is a review of oxazepam metabolism and does not report pharmacogenomic data or specific PK/PD parameters for pinazepam. |
| popPK | Fernández-Cancio_2001 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of nitric oxide synthase inhibition, not a pharmacokinetic study, and contains no PK parameters for pinazepam. |
| PGx | Fernández-Cancio_2001 | not_relevant | 0 | 0 | The paper reports an off-target pharmacological effect of benzodiazepines on nitric oxide synthase activity, not a pharmacogenomic effect on pinazepam's PK or PD parameters. |
| popPK | Janbroers_1984 | irrelevant | 2 | 0 | The paper is a review that describes pharmacokinetic properties qualitatively (e.g., rapid absorption, steady state times) but does not provide quantitative numeric parameter values (CL, V, ka, t1/2) in the evidence. |
| PGx | Janbroers_1984 | not_relevant | 0 | 0 | The paper is a general pharmacological review that discusses standard PK/PD properties but does not report any gene variants, genotypes, or pharmacogenomic effects on pinazepam. |
| PGx | Pacifici_1983 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetics in healthy volunteers without analyzing any gene variants or genotypes. |
| PGx | Pacifici_1983_2 | not_relevant | 0 | 0 | The study describes standard pharmacokinetics in rats and does not report any gene variant or genotype effects on the drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpinazepam%5D&amp;body=Drug%3A%20pinazepam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pinazepam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 04:37 UTC</sub>
