<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;ganaxolone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ganaxolone_Zolkowska2018_reference&quot;,&quot;label&quot;:&quot;Zolkowska_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ganaxolone/Ganaxolone_Zolkowska2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# ganaxolone

- **generic name:** ganaxolone
- **ATC codes:** `N03AX27`
- **DrugBank:** [DB05087](https://go.drugbank.com/drugs/DB05087) · **PubChem:** [CID 6918305](https://pubchem.ncbi.nlm.nih.gov/compound/6918305)
- **molar mass:** 332.528 g/mol (C22H36O2) — DrugBank

## About

Ganaxolone is authorized in the European Union and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3758034](https://www.wikidata.org/wiki/Q3758034), [Wikipedia](https://en.wikipedia.org/wiki/Ganaxolone?oldid=1380834673) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ganaxolone | parent | 332.528 | C22H36O2 | DrugBank | [6918305](https://pubchem.ncbi.nlm.nih.gov/compound/6918305) | Zolkowska_2018 |

## Start here

> **Zolkowska_2018_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> mice. [Run it in the simulator](drugs/drug_ganaxolone/Ganaxolone_Zolkowska2018_reference.md?tab=Simulation) · [record](drugs/drug_ganaxolone/Ganaxolone_Zolkowska2018_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: cross_check_disputed</sub> | [Zolkowska_2018_reference](drugs/drug_ganaxolone/Ganaxolone_Zolkowska2018_reference.md) | ▶ model + simulator | 1-compartment, IV | 5 | Zolkowska D et al., Intramuscular allopregnanolone and gana…, Epilepsia 59 Suppl 2(Suppl… (2018) | [10.1111/epi.13999](https://doi.org/10.1111/epi.13999) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=ganaxolone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` substrate | not captured |
| metabolism | kidney | `CYP3A5` substrate, `UGT1A9` substrate, `UGT2B7` substrate | not captured |
| metabolism | liver | `CYP2B6` substrate, `CYP2C19` substrate, `CYP2D6` substrate, `CYP3A4` substrate, `CYP3A5` substrate, `UGT1A3` substrate, `UGT1A6` substrate, `UGT1A9` substrate, `UGT2B7` substrate | not captured |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate, `UGT1A6` substrate, `UGT2B7` substrate | not captured |

<sub>Actors without a tissue in the table: GABRA1 (modulator), GABRA2 (modulator), GABRA3 (modulator), GABRA4 (modulator), GABRA5 (modulator), GABRA6 (modulator), GABRB1 (modulator), GABRB2 (modulator), GABRB3 (modulator), GABRD (modulator), GABRE (modulator), GABRG1 (modulator), GABRG2 (modulator), GABRG3 (modulator), GABRP (modulator), GABRQ (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 06:56 | 1:05 | 1/0/0 | 0/0/0 | 0/0/0 | 99,631/6,130 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zolkowska_2018.pdf` | Zolkowska D et al., Intramuscular allopregnanolone and gana…, Epilepsia 59 Suppl 2(Suppl… (2018) | popPK | 10 | [10.1111/epi.13999](https://doi.org/10.1111/epi.13999) | [29453777](https://pubmed.ncbi.nlm.nih.gov/29453777) | The abstract explicitly reports quantitative two-compartment PK parameters (Vd, CL, t½, F) for ganaxolone in mice. |
| `Carter_1997.pdf` | Carter RB et al., Characterization of the anticonvulsant…, The Journal of pharmacology… (1997) | pd | 4 |  | [9067315](https://www.ncbi.nlm.nih.gov/pubmed/9067315) | metadata signals extractable PD data (IC50) |
| `Devenish_2021.pdf` | Devenish SO et al., The anticonvulsant zonisamide positivel…, Neuropharmacology (2021) | pd | 4 | [10.1016/j.neuropharm.2020.108371](https://doi.org/10.1016/j.neuropharm.2020.108371) | [33122032](https://www.ncbi.nlm.nih.gov/pubmed/33122032) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-10-07 06:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Carter_1997 | irrelevant | 0 | 0 | The paper reports pharmacodynamic (ED50/TD50) and receptor binding data, but contains no pharmacokinetic parameters (CL, V, t1/2, ka). |
| popPK | Devenish_2021 | irrelevant | 0 | 0 | The paper is an electrophysiological study of zonisamide's effect on glycine receptors; ganaxolone is only mentioned as a comparator agent and no pharmacokinetic parameters are reported. |
| PGx | Martins_2026 | not_relevant | 0 | 0 | The paper is a general review of the antiseizure medication pipeline and does not report specific pharmacogenomic data or PK/PD parameter changes for ganaxolone. |
| popPK | Nik_2017 | irrelevant | 0 | 0 | The paper describes an in vitro pharmacological assay for GABAAR modulation and does not report any pharmacokinetic parameters for ganaxolone. |
| PGx | Nipper_2019 | not_relevant | 4 | 10 | The study reports pharmacodynamic differences (anticonvulsant efficacy) between genotypes for ganaxolone but does not explicitly attribute the effect to a specific identified gene variant, lacking the specific genetic locus required for a pharmacogenomic classification. |
| popPK | Olson_2024 | irrelevant | 0 | 0 | The paper reports clinical efficacy (seizure frequency) and safety outcomes, but contains no pharmacokinetic parameters (e.g., clearance, volume) or PK model data. |
| popPK | Pinna_2014 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study evaluating the effects of ganaxolone on PTSD-like behaviors in mice, and it does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Tobiasz_2025 | not_relevant | 0 | 0 | The paper is a systematic review of clinical treatment outcomes and efficacy for PCDH19 epilepsy and does not report pharmacogenomic data on the pharmacokinetics or pharmacodynamics of ganaxolone. |
| PGx | Zimmern_2022 | not_relevant | 2 | 2 | The paper is a narrative review of genetic epilepsies and mentions ganaxolone efficacy in trials, but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bganaxolone%5D&amp;body=Drug%3A%20ganaxolone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ganaxolone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 06:55 UTC</sub>
