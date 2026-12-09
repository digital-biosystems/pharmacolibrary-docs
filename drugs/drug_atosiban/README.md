<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G02C&quot;,&quot;href&quot;:&quot;atc/G02C.md&quot;},{&quot;label&quot;:&quot;atosiban&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Atosiban_Cox2003_reference&quot;,&quot;label&quot;:&quot;Cox_2003_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atosiban/Atosiban_Cox2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# atosiban

- **generic name:** atosiban
- **ATC codes:** `G02CX01`
- **DrugBank:** [DB09059](https://go.drugbank.com/drugs/DB09059) · **PubChem:** none
- **molar mass:** 994.19 g/mol (C43H67N11O12S2) — DrugBank
- **groups:** approved, investigational

## About

Atosiban is a synthetic peptide hormone antagonist that acts as a tocolytic to halt premature labor. It is given as an intravenous injection or solution to delay imminent preterm birth in pregnant adult women. The medication is authorised in the European Union for the treatment of premature labor.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q421322](https://www.wikidata.org/wiki/Q421322), [Wikipedia](https://en.wikipedia.org/wiki/Atosiban?oldid=1363460344) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| atosiban | parent | 994.19 | C43H67N11O12S2 | DrugBank | — | Cox_2003_PAGE |

## Start here

> **Cox_2003_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> preterm labor patients. [Run it in the simulator](drugs/drug_atosiban/Atosiban_Cox2003_reference.md?tab=Simulation) · [record](drugs/drug_atosiban/Atosiban_Cox2003_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [Cox_2003_PAGE_reference](drugs/drug_atosiban/Atosiban_Cox2003_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Eugène Cox et al., A Population Pharmacokinetic-Pharmacody…, PAGE (2003) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cox_2003_PAGE_UCR](drugs/drug_atosiban/pd_Cox_2003_PAGE_UCR.md) | Uterine Contraction Rate ← atosiban · delayed effect through an effect compartment | — | Eugène Cox et al., A Population Pharmacokinetic-Pharmacody…, PAGE (2003) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=atosiban).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: AVPR1A (target), AVPR1B (target), AVPR2 (target), OXTR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:57 | 0:32 | 1/0/0 | 1/0/0 | 0/0/0 | 12,206/4,221 | einfracz / qwen3.8-27b | 4 | 0/4 | 3/1 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 35 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cox_2003_PAGE.pdf` | Eugène Cox et al., A Population Pharmacokinetic-Pharmacody…, PAGE (2003) | popPK | 10 |  |  | The paper reports explicit quantitative population pharmacokinetic parameters (CL, V, ka) for atosiban in the abstract. |

<sub>queue written 2026-12-08 07:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akerlund_1999 | irrelevant | 0 | 0 | The study reports in vitro receptor binding affinities and contractility effects, not pharmacokinetic disposition parameters (CL, V, etc.) for atosiban. |
| popPK | Chen_1999 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of vascular resistance in rat uterine arteries, using atosiban as a tool compound (receptor antagonist) rather than measuring its pharmacokinetic disposition parameters. |
| popPK | Cherepanov_2023 | irrelevant | 0 | 0 | This is an ex-vivo mechanistic study measuring uterine contraction responses where atosiban is used as an antagonist probe, reporting no pharmacokinetic parameters (CL, V, etc.) for atosiban. |
| popPK | Doret_2002 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of myometrial contractile activity, not a pharmacokinetic study, and atosiban is used only as a comparator agent. |
| popPK | Doret_2003 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assessment of myometrial contractility, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Engstrøm_2000 | irrelevant | 0 | 0 | The study is an in-vitro/mechanistic investigation of myometrial responsiveness to prostaglandins and does not report any pharmacokinetic parameters for atosiban. |
| popPK | Lamont_2003 | irrelevant | 0 | 0 | The paper is a general review discussing the development and clinical efficacy of atosiban as a tocolytic, containing no original pharmacokinetic data or quantitative disposition parameters. |
| popPK | Meyerowitz_2022 | irrelevant | 0 | 0 | The paper is a structural and mechanistic study of the oxytocin receptor using cryo-EM and in vitro assays; atosiban is mentioned only as a reference for an antagonist, with no pharmacokinetic data. |
| popPK | Pierzynski_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of myometrial contractility, not a pharmacokinetic study, and reports no disposition parameters (CL, V, etc.). |
| popPK | Salleh_2013 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study on uterine contraction where atosiban is used as a receptor antagonist comparator, not a PK study of atosiban. |
| popPK | Santos_2016 | irrelevant | 0 | 0 | Atosiban is used only as a comparator agent in an in-vitro pharmacological study on ovine cervical relaxation, with no pharmacokinetic parameters reported. |
| popPK | Stymiest_2005 | irrelevant | 1 | 0 | The paper reports in-vitro pharmacodynamic potency (pA2) and metabolic stability half-lives in tissue for synthetic analogues, not population pharmacokinetic parameters (CL, V, Q) for atosiban itself. |
| popPK | Tahara_2000 | irrelevant | 0 | 0 | The study is a pharmacological characterization of oxytocin receptors in human cells where atosiban is used as a reference antagonist, reporting no pharmacokinetic parameters. |
| popPK | Thornton_2017 | irrelevant | 0 | 0 | The study investigates retosiban, a different oxytocin receptor antagonist, not atosiban, although PK parameters are reported. |
| popPK | Zurfluh_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on myometrial cells focusing on the effects of a plant extract, where atosiban is used only as a reference antagonist to confirm receptor expression, not as the subject of a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batosiban%5D&amp;body=Drug%3A%20atosiban%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atosiban%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 07:56 UTC</sub>
