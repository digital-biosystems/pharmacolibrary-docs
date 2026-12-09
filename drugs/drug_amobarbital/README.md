<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05C&quot;,&quot;href&quot;:&quot;atc/N05C.md&quot;},{&quot;label&quot;:&quot;amobarbital&quot;}]"></div>

# amobarbital

- **generic name:** amobarbital
- **ATC codes:** `N05CA02`
- **DrugBank:** [DB01351](https://go.drugbank.com/drugs/DB01351) · **PubChem:** [CID 2164](https://pubchem.ncbi.nlm.nih.gov/compound/2164)
- **molar mass:** 226.2722 g/mol (C11H18N2O3) — DrugBank
- **groups:** approved, illicit, investigational

## About

Amobarbital is a barbiturate used to treat anxiety, insomnia, and certain types of epilepsy. It is given orally as a capsule or by intramuscular or intravenous injection. Prescriptions for the drug have become increasingly rare as newer medications have gained popularity.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q415850](https://www.wikidata.org/wiki/Q415850), [Wikipedia](https://en.wikipedia.org/wiki/Amobarbital?oldid=1355771919) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| amobarbital | parent | 226.272 | C11H18N2O3 | DrugBank | [2164](https://pubchem.ncbi.nlm.nih.gov/compound/2164) | Endrenyi_1976 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Endrenyi_1976_reference](drugs/drug_amobarbital/Amobarbital_Endrenyi1976_reference.md) | — | 1-compartment (no model) | 3 | Endrenyi L et al., Genetic study of amobarbital eliminatio…, Clinical pharmacology and t… (1976) | [10.1002/cpt1976206701](https://doi.org/10.1002/cpt1976206701) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mandema_1991_reference](drugs/drug_amobarbital/Amobarbital_Mandema1991_reference.md) | — | 1-compartment (no model) | 0 | Mandema JW et al., Estimation of amobarbital plasma-effect…, Journal of pharmacokinetics… (1991) | [10.1007/BF01080870](https://doi.org/10.1007/BF01080870) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=amobarbital).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CHRNA4 (target), CHRNA7 (target), GABRA1 (potentiator), GABRA2 (potentiator), GABRA3 (potentiator), GABRA4 (potentiator), GABRA5 (potentiator), GABRA6 (potentiator), GRIA2 (target), GRIK2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 18:54 | 0:04 | 1/1/0 | 0/0/0 | 0/0/0 | 3,769/172 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Veng-Pedersen_1991.pdf` | Veng-Pedersen P et al., A system approach to pharmacodynamics.…, Journal of pharmaceutical s… (1991) | pd | 4 | [10.1002/jps.2600800518](https://doi.org/10.1002/jps.2600800518) | [1880731](https://www.ncbi.nlm.nih.gov/pubmed/1880731) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Foster_1997.pdf` | Foster RH et al., Paroxetine : a review of its pharmacolo…, CNS drugs (1997) | pgx | 8 | [10.2165/00023210-199708020-00010](https://doi.org/10.2165/00023210-199708020-00010) | [23338224](https://www.ncbi.nlm.nih.gov/pubmed/23338224) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-11-23 18:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brien_1975 | relevant | 6 | 0 | The study is a PK study of amobarbital in humans, but no quantitative amobarbital parameters (half-life, CL, V) are reported in the evidence; only DPH data and a qualitative correlation are given. |
| PGx | Brien_1975 | not_relevant | 0 | 0 | The study analyzes pharmacokinetic parameters in a general population and correlates DPH and amobarbital half-lives, but reports no data on gene variants or genotypes affecting drug disposition. |
| popPK | Foster_1997 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| PGx | Foster_1997 | not_relevant | 0 | 0 | The paper reviews Paroxetine, not amobarbital, and does not report pharmacogenomic effects on amobarbital PK/PD. |
| popPK | Lähdesmäki_1999 | irrelevant | 0 | 0 | The paper describes a method for measuring oxygen consumption in cells and uses amobarbital only as a metabolic inhibitor to validate the sensor, reporting no pharmacokinetic parameters. |
| PGx | Lähdesmäki_1999 | not_relevant | 0 | 0 | The paper describes a method for measuring oxygen consumption in cells and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of amobarbital. |
| popPK | Mandema_1991 | irrelevant | 4 | 2 | The study focuses on pharmacodynamic effect-site equilibration kinetics (conductance functions, hysteresis, EC50) rather than standard pharmacokinetic disposition parameters like clearance or volume of distribution, and specific kinetic rate constants are not explicitly provided in the text. |
| PGx | Mandema_1991 | not_relevant | 0 | 0 | The study focuses on pharmacokinetic modeling of plasma-effect site equilibration in rats and contains no information regarding genetic variants or pharmacogenomics. |
| popPK | Mathers_2007 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology study measuring receptor potency (EC50) in brain slices, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Mathers_2007 | not_relevant | 0 | 0 | The paper studies the electrophysiological effects of barbiturates on GABA(A) receptors in brain slices but does not report any pharmacogenomic (gene variant) influence on PK or PD parameters. |
| popPK | Reilly_1978 | irrelevant | 1 | 0 | The study describes qualitative pharmacokinetic changes (enzyme induction/saturation) in dogs following a single dose of amobarbital, but does not report quantitative disposition parameters (CL, V, ka) for amobarbital itself. |
| PGx | Reilly_1978 | not_relevant | 0 | 0 | The paper investigates dose-dependent enzyme induction in dogs, not the impact of a specific gene variant or genotype on pharmacokinetics. |
| popPK | Toide_2004 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study characterizing UGT enzymes using AS-3201, mentioning amobarbital only as a correlate for enzymatic activity without reporting any quantitative PK parameters (CL, V, etc.) for amobarbital. |
| PGx | Toide_2004 | not_relevant | 3 | 0 | The paper discusses the enzymes involved in amobarbital metabolism using a surrogate substrate (AS-3201) and reports correlations in liver microsomes, but it does not report pharmacogenomic effects (gene variants affecting PK/PD parameters) in humans. |
| popPK | Veng-Pedersen_1991 | irrelevant | 0 | 0 | The paper is a pharmacodynamic modeling study (COLAPS algorithm) that uses amobarbital only as an illustrative example for PD modeling, without reporting quantitative pharmacokinetic parameters (CL, V, etc.) for amobarbital. |
| PGx | Veng-Pedersen_1991 | not_relevant | 0 | 0 | The paper describes a pharmacodynamic modeling algorithm (COLAPS) and its application to amobarbital, but does not report any pharmacogenomic effects or gene-variant interactions. |
| popPK | Verpooten_1982 | relevant | 8 | 0 | The paper explicitly states that amobarbital showed one-compartment kinetics in intoxicated patients, making it a relevant PK study, but the provided evidence contains no numeric parameter values (CL, V, etc.). |
| PGx | Verpooten_1982 | not_relevant | 0 | 0 | The paper studies extracorporeal clearance in poisoning and does not investigate the influence of genetic variants on pharmacokinetics. |
| popPK | Yost_1993 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor binding/inhibition, not a pharmacokinetic study, and contains no disposition parameters (CL, V, t1/2) for amobarbital. |
| PGx | Yost_1993 | not_relevant | 0 | 0 | The study investigates the electrophysiological mechanism of action (binding site) on receptor mutants, not human pharmacogenomic effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamobarbital%5D&amp;body=Drug%3A%20amobarbital%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amobarbital%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 18:54 UTC</sub>
