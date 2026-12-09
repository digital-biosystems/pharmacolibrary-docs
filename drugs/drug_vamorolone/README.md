<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H02A&quot;,&quot;href&quot;:&quot;atc/H02A.md&quot;},{&quot;label&quot;:&quot;vamorolone&quot;}]"></div>

# vamorolone

- **generic name:** vamorolone
- **ATC codes:** `H02AB18`
- **DrugBank:** [DB15114](https://go.drugbank.com/drugs/DB15114) · **PubChem:** none
- **molar mass:** 356.462 g/mol (C22H28O4) — DrugBank
- **groups:** approved, investigational

## About

Vamorolone is a synthetic corticosteroid and dual atypical glucocorticoid and antimineralocorticoid used to treat Duchenne muscular dystrophy. It is taken by mouth. The drug is authorised in the United States and the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27089127](https://www.wikidata.org/wiki/Q27089127), [Wikipedia](https://en.wikipedia.org/wiki/Vamorolone?oldid=1339060949) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vamorolone | parent | 356.462 | C22H28O4 | DrugBank | — | Li_2024, Mavroudis_2019 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Li_2024_reference](drugs/drug_vamorolone/Vamorolone_Li2024_reference.md) | — | 1-compartment (no model) | 4 | Li X et al., Assessing Pharmacogenomic loci Associat…, Journal of clinical pharmac… (2024) | [10.1002/jcph.2446](https://doi.org/10.1002/jcph.2446) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Mavroudis_2019_reference](drugs/drug_vamorolone/Vamorolone_Mavroudis2019_reference.md) | — | 1-compartment (no model) | 2 | Mavroudis PD et al., Population Pharmacokinetics of Vamorolo…, Journal of clinical pharmac… (2019) | [10.1002/jcph.1388](https://doi.org/10.1002/jcph.1388) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Bundgaard_2024_PAGE_3_6MWD](drugs/drug_vamorolone/pd_Bundgaard_2024_PAGE_3_6MWD.md) | six-minute walking distance ← vamorolone · direct sigmoid Emax (Hill) effect | — | Bundgaard et al., Characterization of the population dose…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Bundgaard_2024_PAGE_3_NSAA](drugs/drug_vamorolone/pd_Bundgaard_2024_PAGE_3_NSAA.md) | NSAA total score (17-item test) ← vamorolone · direct sigmoid Emax (Hill) effect | — | Bundgaard et al., Characterization of the population dose…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Bundgaard_2024_PAGE_3_TTSV](drugs/drug_vamorolone/pd_Bundgaard_2024_PAGE_3_TTSV.md) | time to stand velocity ← vamorolone · direct sigmoid Emax (Hill) effect | — | Bundgaard et al., Characterization of the population dose…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vamorolone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | `CYP3A5` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` substrate, `CYP3A4` inducer/substrate, `CYP3A5` substrate, `UGT1A3` substrate, `UGT2B17` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/substrate, `CYP3A5` substrate, `UGT2B17` substrate, `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: NR3C1 (target), NR3C2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:32 | 0:10 | 0/2/0 | 3/0/0 | 0/0/0 | 7,366/1,923 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bundgaard_2024_PAGE_3.pdf` | Bundgaard et al., Characterization of the population dose…, PAGE (2024) | popPK | 10 |  |  | The paper describes a population PK model for vamorolone, but specific numeric parameter values (CL, V, etc.) are not provided in the extracted text. |
| `Mummidivarpu_2026.pdf` | Mummidivarpu S et al., Exposure-response of serum biomarkers t…, Steroids (2026) | pd | 5 | [10.1016/j.steroids.2025.109721](https://doi.org/10.1016/j.steroids.2025.109721) | [41265551](https://www.ncbi.nlm.nih.gov/pubmed/41265551) | metadata signals extractable PD data (Exposure-response) |

<sub>queue written 2026-12-07 07:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bundgaard_2024_PAGE_3 | relevant | 10 | 0 | The paper describes a population PK model for vamorolone, but specific numeric parameter values (CL, V, etc.) are not provided in the extracted text. |
| PGx | Khodabukus_2024 | not_relevant | 0 | 0 | The paper investigates the mechanism of LGMD2B pathology and drug efficacy but does not report any pharmacogenomic study of vamorolone's PK or PD parameters. |
| popPK | Li_2020 | irrelevant | 2 | 0 | This is an exposure-response (pharmacodynamic) study reporting Emax and E50 values, not a pharmacokinetic study reporting disposition parameters like CL, V, or ka. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The study explicitly reports that none of the tested genetic covariates had a significant impact on the pharmacokinetics of vamorolone. |
| popPK | Mummidivarpu_2026 | irrelevant | 1 | 0 | The study focuses on pharmacodynamic exposure-response of serum proteins, not pharmacokinetic disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvamorolone%5D&amp;body=Drug%3A%20vamorolone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vamorolone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:36 UTC</sub>
