<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D04A&quot;,&quot;href&quot;:&quot;atc/D04A.md&quot;},{&quot;label&quot;:&quot;tripelennamine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tripelennamine_Wasfi2000_reference&quot;,&quot;label&quot;:&quot;Wasfi_2000_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tripelennamine/Tripelennamine_Wasfi2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# tripelennamine

- **generic name:** tripelennamine
- **ATC codes:** `D04AA04`, `R06AC04`
- **DrugBank:** [DB00792](https://go.drugbank.com/drugs/DB00792) · **PubChem:** [CID 5587](https://pubchem.ncbi.nlm.nih.gov/compound/5587)
- **molar mass:** 255.358 g/mol (C16H21N3) — DrugBank
- **groups:** approved, vet_approved

## About

Tripelennamine is a first-generation antihistamine used to treat allergies such as hay fever, rhinitis, and urticaria. It is taken orally as tablets and is well absorbed. It can also be applied topically as a cream or stick or used vaginally.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q415203](https://www.wikidata.org/wiki/Q415203), [Wikipedia](https://en.wikipedia.org/wiki/Tripelennamine?oldid=1359017200) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tripelennamine | parent | 255.358 | C16H21N3 | DrugBank | [5587](https://pubchem.ncbi.nlm.nih.gov/compound/5587) | Wasfi_2000 |

## Start here

> **Wasfi_2000_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> horses and camels, n = 11. [Run it in the simulator](drugs/drug_tripelennamine/Tripelennamine_Wasfi2000_reference.md?tab=Simulation) · [record](drugs/drug_tripelennamine/Tripelennamine_Wasfi2000_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span><br><sub>blocking: cross_check_disputed</sub> | [Wasfi_2000_reference](drugs/drug_tripelennamine/Tripelennamine_Wasfi2000_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Wasfi IA et al., Comparative disposition of tripelennami…, Journal of veterinary pharm… (2000) | [10.1046/j.1365-2885.2000.00261.x](https://doi.org/10.1046/j.1365-2885.2000.00261.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tripelennamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder/regulator | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP2D6` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 06:48 | 0:58 | 1/0/0 | 0/0/0 | 0/0/0 | 30,675/7,628 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wasfi_2000.pdf` | Wasfi IA et al., Comparative disposition of tripelennami…, Journal of veterinary pharm… (2000) | popPK | 10 | [10.1046/j.1365-2885.2000.00261.x](https://doi.org/10.1046/j.1365-2885.2000.00261.x) | [11110101](https://pubmed.ncbi.nlm.nih.gov/11110101) | The study reports quantitative PK parameters (CL, Vss, Vc, t1/2) for tripelennamine in horses and camels with numeric values provided in the abstract. |
| `He_2002.pdf` | He N et al., Inhibitory effects of H1-antihistamines…, European journal of clinica… (2002) | pgx | 8 | [10.1007/s00228-001-0399-0](https://doi.org/10.1007/s00228-001-0399-0) | [11936702](https://www.ncbi.nlm.nih.gov/pubmed/11936702) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-11-24 06:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hamelin_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP2D6 inhibition and does not report pharmacokinetic disposition parameters (CL, V, t1/2) for tripelennamine. |
| PGx | Hamelin_1998 | not_relevant | 2 | 0 | The study characterizes in vitro CYP2D6 inhibition by antihistamines (including tripelennamine) but does not report pharmacogenomic effects (gene variants/genotypes) on the PK or PD parameters of tripelennamine itself. |
| popPK | He_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP inhibition by tripelennamine, not a pharmacokinetic study reporting disposition parameters. |
| PGx | He_2002 | not_relevant | 0 | 0 | The paper describes the inhibitory effects of H1-antihistamines on CYP enzymes, but does not report any pharmacogenomic variation (gene variants) affecting the PK or PD of tripelennamine. |
| popPK | Samuelov_1979 | irrelevant | 0 | 0 | The study investigates in vitro drug release kinetics from ethylcellulose-polyethylene glycol films, not in vivo pharmacokinetic disposition parameters for tripelennamine. |
| PGx | Samuelov_1979 | not_relevant | 0 | 0 | The paper reports physical drug release kinetics from films, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Sansone_1986 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation in mice that does not report any pharmacokinetic parameters for tripelennamine. |
| PGx | Sansone_1986 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (morphine and tripelennamine) in a standard mouse strain without investigating any genetic variants or genotypes. |
| popPK | Sansone_1987 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice focusing on locomotor activity interactions, not a pharmacokinetic study. |
| PGx | Sansone_1987 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions in mice, not pharmacogenomic effects (gene variants) on PK or PD. |
| popPK | Walker_1985 | irrelevant | 0 | 0 | The paper describes a liquid chromatographic assay method for dosage forms and reports recovery percentages, not pharmacokinetic parameters. |
| PGx | Walker_1985 | not_relevant | 0 | 0 | The paper describes a liquid chromatographic assay method for various drugs including tripelennamine, but it does not report any pharmacogenomic studies or gene-based effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Wasfi_2000 | not_relevant | 0 | 0 | The paper compares pharmacokinetics in different animal species (horses and camels) and does not investigate gene variants or genotypes. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btripelennamine%5D&amp;body=Drug%3A%20tripelennamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tripelennamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 06:47 UTC</sub>
