<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N04B&quot;,&quot;href&quot;:&quot;atc/N04B.md&quot;},{&quot;label&quot;:&quot;pramipexole&quot;}]"></div>

# pramipexole

- **generic name:** pramipexole
- **ATC codes:** `N04BC05`
- **DrugBank:** [DB00413](https://go.drugbank.com/drugs/DB00413) · **PubChem:** [CID 119570](https://pubchem.ncbi.nlm.nih.gov/compound/119570)
- **molar mass:** 211.327 g/mol (C10H17N3S) — DrugBank
- **groups:** approved, investigational

## About

Pramipexole is a non-ergoline dopamine agonist used primarily for Parkinson's disease and restless legs syndrome. It is administered orally in tablet form. The medication is widely used and available as a generic product.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q421304](https://www.wikidata.org/wiki/Q421304), [Wikipedia](https://en.wikipedia.org/wiki/Pramipexole?oldid=1382846098) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pramipexole | parent | 211.327 | C10H17N3S | DrugBank | [119570](https://pubchem.ncbi.nlm.nih.gov/compound/119570) | Dansirikul_2009_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Dansirikul_2009_PAGE_reference](drugs/drug_pramipexole/Pramipexole_Dansirikul2009_reference.md) | — | 1-compartment (no model) | 1 | C Dansirikul et al., Population pharmacokinetic analysis of…, PAGE (2009) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pramipexole).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | liver | `SLC22A3` unknown | DrugBank actor |
| distribution | placenta | `SLC22A3` unknown | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` unknown | DrugBank actor |
| metabolism | liver | `SLC22A1` substrate | DrugBank actor |
| excretion | kidney | `SLC22A2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA2A (target), DRD2 (target), DRD3 (target), DRD4 (target), HTR1A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:38 | 0:29 | 1/0/0 | 0/0/0 | 0/0/0 | 11,215/3,510 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dansirikul_2009_PAGE.pdf` | C Dansirikul et al., Population pharmacokinetic analysis of…, PAGE (2009) | popPK | 10 |  |  | The study is a population PK analysis of pramipexole in humans, and specific quantitative values for CL/F and V3/F are explicitly reported in the abstract results. |

<sub>queue written 2026-12-08 04:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cardon-Dunbar_2017 | irrelevant | 2 | 2 | The paper is a clinical case report that reports a single plasma concentration and an estimated half-life, but it does not provide the quantitative disposition parameters (such as Clearance CL or Volume of Distribution V) or a population-PK model required for extraction. |
| PGx | Cardon-Dunbar_2017 | not_relevant | 0 | 0 | The paper is a clinical case report describing an acute overdose and its toxicological consequences, containing no information on gene variants, genotypes, or phenotypes influencing pharmacokinetics or pharmacodynamics. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The study is a bioequivalence trial comparing generic and original pramipexole formulations in healthy Chinese volunteers, with no data on genetic variants or pharmacogenomic effects. |
| popPK | Ferger_2010 | irrelevant | 4 | 0 | The study is a PK-PD study in rats that references pharmacokinetic data (plasma/extracellular levels, time to max levels), but no quantitative parameter values (CL, V, ka) are present in the evidence, and the primary focus is on PD outcomes (akinesia reversal). |
| PGx | Ferger_2010 | not_relevant | 0 | 0 | The study investigates pharmacokinetics and pharmacodynamics in animal models without any reference to genetic variants, genotypes, or pharmacogenomics. |
| popPK | Fici_1997 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of dopamine receptor activity and cAMP formation, reporting no pharmacokinetic parameters for pramipexole. |
| PGx | Fici_1997 | not_relevant | 0 | 0 | The paper investigates D1 receptor activity in a cell model and does not report pharmacogenomic effects (gene variants) on the PK or PD of pramipexole. |
| popPK | Presgraves_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuroprotection and receptor binding, not a pharmacokinetic study, and contains no PK parameters like clearance or volume. |
| PGx | Presgraves_2004 | not_relevant | 0 | 0 | The paper describes in vitro neuroprotection mechanisms in cell lines and does not report human pharmacogenomic effects on PK or PD parameters. |
| popPK | Singhal_2021 | irrelevant | 5 | 0 | The paper reports on the mechanism of transdermal delivery and qualitative concentration profiles (following current inputs) but does not provide standard quantitative pharmacokinetic parameters (CL, V, ka, t1/2) or a compartmental PK model for pramipexole. |
| PGx | Singhal_2021 | not_relevant | 0 | 0 | The paper evaluates iontophoretic patch delivery of pramipexole and does not investigate any genetic variants or pharmacogenomic factors. |
| popPK | Soto_2010 | relevant | 10 | 0 | The study reports a population PK model for pramipexole in humans, but specific numeric parameter values are not provided in the evidence. |
| PGx | Soto_2010 | not_relevant | 0 | 0 | The study focuses on the population in vitro-in vivo correlation (IVIVC) for slow-release formulations and does not involve any genetic variants or pharmacogenomic analysis. |
| popPK | Tadori_2014 | irrelevant | 1 | 0 | The paper is a review discussing the correlation between therapeutic plasma concentrations and in vitro receptor pharmacology (EC50), not a study reporting quantitative population pharmacokinetic parameters (CL, V, Q, etc.) for pramipexole. |
| PGx | Tadori_2014 | not_relevant | 0 | 0 | The paper discusses therapeutic plasma concentrations and in vitro receptor pharmacology for dopamine agonists, but does not report pharmacogenomic effects (gene variants) on PK or PD parameters for pramipexole. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper reports population pharmacodynamic (efficacy) parameters, not pharmacokinetic disposition parameters for pramipexole. |
| PGx | Zhang_2019 | not_relevant | 0 | 0 | The paper compares drug efficacies using a population pharmacodynamic model but does not investigate gene variants or genotypes. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpramipexole%5D&amp;body=Drug%3A%20pramipexole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pramipexole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 04:38 UTC</sub>
