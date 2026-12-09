<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M03A&quot;,&quot;href&quot;:&quot;atc/M03A.md&quot;},{&quot;label&quot;:&quot;vecuronium&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vecuronium_Xue1997_reference&quot;,&quot;label&quot;:&quot;Xue_1997_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vecuronium/Vecuronium_Xue1997_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# vecuronium

- **generic name:** vecuronium
- **ATC codes:** `M03AC03`
- **DrugBank:** [DB01339](https://go.drugbank.com/drugs/DB01339) · **PubChem:** [CID 39765](https://pubchem.ncbi.nlm.nih.gov/compound/39765)
- **molar mass:** 557.8274 g/mol (C34H57N2O4) — DrugBank
- **groups:** approved, investigational

## About

Vecuronium is a peripheral muscle relaxant used to relax muscles during medical procedures. It is given by injection. The drug is currently approved and used in clinical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q421224](https://www.wikidata.org/wiki/Q421224), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vecuronium | parent | 557.827 | C34H57N2O4 | DrugBank | [39765](https://pubchem.ncbi.nlm.nih.gov/compound/39765) | Cronnelly_1983, Vega-Villa_2014, Xue_1997, Xue_1998 |
| 3-desacetylvecuronium | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Xue_1997_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> adult patients undergoing plastic surgery. [Run it in the simulator](drugs/drug_vecuronium/Vecuronium_Xue1997_reference.md?tab=Simulation) · [record](drugs/drug_vecuronium/Vecuronium_Xue1997_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Cronnelly_1983 · CL</text><circle cx="440.6" cy="30.0" r="4" fill="#ef6c00"><title>Cronnelly_1983 · CL: 5.2 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Vega-Villa_2014 · CL</text><circle cx="490.1" cy="46.0" r="4" fill="#ef6c00"><title>Vega-Villa_2014 · CL: 7.2 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Xue_1998 · V ·/kg</text><circle cx="345.0" cy="30.0" r="4" fill="#ef6c00"><title>Xue_1998 · V ·/kg: 2.772 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Xue_1997 · V ·/kg</text><circle cx="355.0" cy="46.0" r="4" fill="#78909c"><title>Xue_1997 · V ·/kg: 2.961 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Xue_1997_reference](drugs/drug_vecuronium/Vecuronium_Xue1997_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Xue FS et al., Pharmacokinetics of vecuronium during a…, British journal of anaesthe… (1997) | [10.1093/bja/79.5.612](https://doi.org/10.1093/bja/79.5.612) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Cronnelly_1983_reference](drugs/drug_vecuronium/Vecuronium_Cronnelly1983_reference.md) | — | 1-compartment (no model) | 2 | Cronnelly R et al., Pharmacokinetics and pharmacodynamics o…, Anesthesiology (1983) | [10.1097/00000542-198305000-00002](https://doi.org/10.1097/00000542-198305000-00002) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Vega-Villa_2014_reference](drugs/drug_vecuronium/Vecuronium_VegaVilla2014_reference.md) | — | 1-compartment (no model) | 1 | Vega-Villa KR et al., Vecuronium pharmacokinetics in patients…, British journal of anaesthe… (2014) | [10.1093/bja/aet309](https://doi.org/10.1093/bja/aet309) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Xue_1998_reference](drugs/drug_vecuronium/Vecuronium_Xue1998_reference.md) | — | 1-compartment (no model) | 2 | Xue FS et al., The pharmacokinetics of vecuronium in m…, Anesthesia and analgesia (1998) | [10.1097/00000539-199806000-00036](https://doi.org/10.1097/00000539-199806000-00036) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Caldwell_1994_reference](drugs/drug_vecuronium/Vecuronium_Caldwell1994_reference.md) | — | parent + metabolite (no model) | 0 | Caldwell JE et al., The pharmacodynamics and pharmacokineti…, The Journal of pharmacology… (1994) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Caldwell_2000_reference](drugs/drug_vecuronium/Vecuronium_Caldwell2000_reference.md) | — | 1-compartment (no model) | 0 | Caldwell JE et al., Temperature-dependent pharmacokinetics…, Anesthesiology (2000) | [10.1097/00000542-200001000-00018](https://doi.org/10.1097/00000542-200001000-00018) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Sohn_1986_reference](drugs/drug_vecuronium/Vecuronium_Sohn1986_reference.md) | — | 1-compartment (no model) | 0 | Sohn YJ et al., Comparative pharmacokinetics and dynami…, Anesthesia and analgesia (1986) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Alloul_1996_adductor_pollicis_force_of_contraction](drugs/drug_vecuronium/pd_Alloul_1996_adductor_pollicis_force_of_contraction.md) | adductor pollicis force of contraction ← vecuronium · direct sigmoid Emax (Hill) effect | — | Alloul K et al., Pharmacokinetic origin of carbamazepine…, Anesthesiology (1996) | [10.1097/00000542-199602000-00010](https://doi.org/10.1097/00000542-199602000-00010) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Brady_1987_ED50](drugs/drug_vecuronium/pd_Brady_1987_ED50.md) | neuromuscular block ← dose · inhibition effect | — | Brady MM et al., Influence of "priming" on the potency o…, British journal of anaesthe… (1987) | [10.1093/bja/59.10.1245](https://doi.org/10.1093/bja/59.10.1245) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Caldwell_2000_T1](drugs/drug_vecuronium/pd_Caldwell_2000_T1.md) | mechanical response of the adductor pollicis ← vecuronium · inhibition effect | — | Caldwell JE et al., Temperature-dependent pharmacokinetics…, Anesthesiology (2000) | [10.1097/00000542-200001000-00018](https://doi.org/10.1097/00000542-200001000-00018) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ducharme_1993_muscle_relaxation](drugs/drug_vecuronium/pd_Ducharme_1993_muscle_relaxation.md) | muscle relaxation ← vecuronium · delayed effect through an effect compartment | — | Ducharme J et al., Importance of early blood sampling on v…, Clinical pharmacokinetics (1993) | [10.2165/00003088-199324060-00006](https://doi.org/10.2165/00003088-199324060-00006) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fisher_1985_twitch_tension](drugs/drug_vecuronium/pd_Fisher_1985_twitch_tension.md) | twitch tension ← vecuronium · direct sigmoid Emax (Hill) effect | — | Fisher DM et al., Vecuronium kinetics and dynamics in ane…, Clinical pharmacology and t… (1985) | [10.1038/clpt.1985.62](https://doi.org/10.1038/clpt.1985.62) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fisher_1997_AP](drugs/drug_vecuronium/pd_Fisher_1997_AP.md) | Adductor pollicis twitch tension ← vecuronium · direct sigmoid Emax (Hill) effect | — | Fisher DM et al., Pharmacodynamic modeling of vecuronium-…, Anesthesiology (1997) | [10.1097/00000542-199703000-00007](https://doi.org/10.1097/00000542-199703000-00007) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fisher_1997_LA](drugs/drug_vecuronium/pd_Fisher_1997_LA.md) | Laryngeal adductors twitch tension ← vecuronium · direct sigmoid Emax (Hill) effect | — | Fisher DM et al., Pharmacodynamic modeling of vecuronium-…, Anesthesiology (1997) | [10.1097/00000542-199703000-00007](https://doi.org/10.1097/00000542-199703000-00007) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fisher_1997_2_AP_TOF](drugs/drug_vecuronium/pd_Fisher_1997_2_AP_TOF.md) | Mechanical response to train-of-four stimulation at the adductor pollicis ← vecuronium · direct sigmoid Emax (Hill) effect | — | Fisher DM et al., Are plasma concentration values necessa…, Anesthesiology (1997) | [10.1097/00000542-199703000-00008](https://doi.org/10.1097/00000542-199703000-00008) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fisher_1997_2_LA_TOF](drugs/drug_vecuronium/pd_Fisher_1997_2_LA_TOF.md) | Mechanical response to train-of-four stimulation at the laryngeal adductors ← vecuronium · direct sigmoid Emax (Hill) effect | — | Fisher DM et al., Are plasma concentration values necessa…, Anesthesiology (1997) | [10.1097/00000542-199703000-00008](https://doi.org/10.1097/00000542-199703000-00008) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_2018_TOF](drugs/drug_vecuronium/pd_Park_2018_TOF.md) | twitch response of the adductor pollicis muscle ← vecuronium · delayed effect through an effect compartment | — | Park SY et al., Estimation of the effect-site equilibra…, Korean journal of anesthesi… (2018) | [10.4097/kjae.2018.71.2.113](https://doi.org/10.4097/kjae.2018.71.2.113) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Shanks_1995_T25_T75](drugs/drug_vecuronium/pd_Shanks_1995_T25_T75.md) | twitch depression ← vecuronium · direct sigmoid Emax (Hill) effect | — | Shanks CA et al., Calculation of an effect compartment ra…, British journal of anaesthe… (1995) | [10.1093/bja/75.1.109](https://doi.org/10.1093/bja/75.1.109) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sohn_1986_twitch_height](drugs/drug_vecuronium/pd_Sohn_1986_twitch_height.md) | twitch height ← vecuronium · delayed effect through an effect compartment | — | Sohn YJ et al., Comparative pharmacokinetics and dynami…, Anesthesia and analgesia (1986) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.98).">mouse</span> | [Wang_2010_ACh_currents](drugs/drug_vecuronium/pd_Wang_2010_ACh_currents.md) | currents induced by 30 micromol/L acetylcholine ← vecuronium · direct sigmoid Emax (Hill) effect | — | Wang H et al., Different magnitude of resistance to no…, Acta pharmacologica Sinica (2010) | [10.1038/aps.2010.26](https://doi.org/10.1038/aps.2010.26) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wright_1994_adductor_pollicis_twitch_tension](drugs/drug_vecuronium/pd_Wright_1994_adductor_pollicis_twitch_tension.md) | adductor pollicis twitch tension ← vecuronium · delayed effect through an effect compartment | — | Wright PM et al., Cumulative characteristics of atracuriu…, Anesthesiology (1994) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vecuronium).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CHRNA2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:55 | 0:03 | 4/3/0 | 14/0/0 | 0/0/0 | 3,675/97 | einfracz / qwen3.8-27b | 19 | 1/13 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 397 matched, 122 returned
- **screened:** 10  ·  **relevant:** 10
- **records:** 7  ·  extracted 1  ·  needs review 3  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bragg_1994.pdf` | Bragg P et al., Comparison of twitch depression of the…, Anesthesiology (1994) | pd | 5 | [10.1097/00000542-199402000-00011](https://doi.org/10.1097/00000542-199402000-00011) | [7906111](https://www.ncbi.nlm.nih.gov/pubmed/7906111) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Fawcett_1993.pdf` | Fawcett WJ et al., Comparison of recovery index of rocuron…, Anaesthesia (1993) | pd | 5 | [10.1111/j.1365-2044.1993.tb06900.x](https://doi.org/10.1111/j.1365-2044.1993.tb06900.x) | [8096371](https://www.ncbi.nlm.nih.gov/pubmed/8096371) | metadata signals extractable PD data (effectcompartment) |
| `Smith_1988.pdf` | Smith CE et al., Cumulative dose-response with infusion:…, Clinical pharmacology and t… (1988) | pd | 5 | [10.1038/clpt.1988.113](https://doi.org/10.1038/clpt.1988.113) | [2898986](https://www.ncbi.nlm.nih.gov/pubmed/2898986) | metadata signals extractable PD data (effectcompartment) |
| `Warwick_1998.pdf` | Warwick NR et al., Pharmacokinetic analysis of the effect…, Anesthesiology (1998) | pd | 5 | [10.1097/00000542-199804000-00005](https://doi.org/10.1097/00000542-199804000-00005) | [9579494](https://www.ncbi.nlm.nih.gov/pubmed/9579494) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Wright_1994.pdf` | Wright PM et al., Cumulative characteristics of atracuriu…, Anesthesiology (1994) | pd | 5 |  | [7913801](https://www.ncbi.nlm.nih.gov/pubmed/7913801) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `van_1998.pdf` | van Meurs WL et al., Pharmacokinetic-pharmacodynamic model f…, IEEE transactions on bio-me… (1998) | pd | 5 | [10.1109/10.668748](https://doi.org/10.1109/10.668748) | [9581056](https://www.ncbi.nlm.nih.gov/pubmed/9581056) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Coste_2000.pdf` | Coste C et al., Nitrous oxide prevents movement during…, Anesthesia and analgesia (2000) | pd | 4 | [10.1097/00000539-200007000-00024](https://doi.org/10.1097/00000539-200007000-00024) | [10866899](https://www.ncbi.nlm.nih.gov/pubmed/10866899) | metadata signals extractable PD data (effectcompartment) |
| `Fragen_1983.pdf` | Fragen RJ et al., Interactions of diisopropyl phenol (ICI…, British journal of anaesthe… (1983) | pd | 4 | [10.1093/bja/55.5.433](https://doi.org/10.1093/bja/55.5.433) | [6133527](https://www.ncbi.nlm.nih.gov/pubmed/6133527) | metadata signals extractable PD data (EC50) |
| `Garland_1998.pdf` | Garland CM et al., The actions of muscle relaxants at nico…, European journal of pharmac… (1998) | pd | 4 | [10.1016/s0014-2999(98)00542-1](https://doi.org/10.1016/s0014-2999(98)00542-1) | [9788777](https://www.ncbi.nlm.nih.gov/pubmed/9788777) | metadata signals extractable PD data (EC50) |
| `Guignard_2000.pdf` | Guignard B et al., The effect of remifentanil on the bispe…, Anesthesia and analgesia (2000) | pd | 4 | [10.1097/00000539-200001000-00034](https://doi.org/10.1097/00000539-200001000-00034) | [10624998](https://www.ncbi.nlm.nih.gov/pubmed/10624998) | metadata signals extractable PD data (effectcompartment) |
| `Hood_1995.pdf` | Hood JR et al., No effect of circulating drug upon isol…, Anaesthesia (1995) | pd | 4 | [10.1111/j.1365-2044.1995.tb15111.x](https://doi.org/10.1111/j.1365-2044.1995.tb15111.x) | [7653757](https://www.ncbi.nlm.nih.gov/pubmed/7653757) | metadata signals extractable PD data (effectcompartment) |
| `Mishra_1994.pdf` | Mishra Y et al., In-vitro interaction between H2 antagon…, The Journal of pharmacy and… (1994) | pd | 4 | [10.1111/j.2042-7158.1994.tb03779.x](https://doi.org/10.1111/j.2042-7158.1994.tb03779.x) | [7913133](https://www.ncbi.nlm.nih.gov/pubmed/7913133) | metadata signals extractable PD data (EC50) |
| `Redai_1995.pdf` | Redai I et al., Interaction of decamethonium with hexam…, Anesthesia and analgesia (1995) | pd | 4 | [10.1097/00000539-199510000-00019](https://doi.org/10.1097/00000539-199510000-00019) | [7574008](https://www.ncbi.nlm.nih.gov/pubmed/7574008) | metadata signals extractable PD data (EC50) |
| `Rimaniol_1996.pdf` | Rimaniol JM et al., A comparison of the neuromuscular block…, Anesthesia and analgesia (1996) | pd | 4 | [10.1097/00000539-199610000-00027](https://doi.org/10.1097/00000539-199610000-00027) | [8831326](https://www.ncbi.nlm.nih.gov/pubmed/8831326) | metadata signals extractable PD data (EMAX) |

<sub>queue written 2026-12-08 05:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Appadu_1994 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay investigating interaction with muscarinic receptors, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Arden_1988 | relevant | 9 | 1 | The study reports a compartmental PK model for vecuronium but provides only qualitative results (unchanged) without specific numeric values for clearance, volume, or half-life in the provided text. |
| popPK | Bencini_1986 | irrelevant | 5 | 0 | The abstract describes the study and concludes a three-compartment model but provides no specific numeric values for clearance, volume, or half-life in the provided text. |
| popPK | Black_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rapacuronium, not vecuronium. |
| popPK | Bragg_1994 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| popPK | Chae_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetic-pharmacodynamic modeling of rocuronium for motor-evoked potentials, with vecuronium only mentioned as a comparator in a previous animal study. |
| popPK | Chidambaran_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of propofol, not vecuronium. |
| popPK | Coste_2000 | irrelevant | 0 | 0 | VECURONIUM is used only as a co-administered neuromuscular blocking agent for intubation in a study focused on Nitrous Oxide and BIS, with no PK parameters reported. |
| popPK | Costerus_2021 | irrelevant | 0 | 0 | This is a neuromonitoring study in neonates where vecuronium is merely a co-administered muscle relaxant, with no pharmacokinetic parameters reported. |
| popPK | Dubey_2020 | irrelevant | 0 | 0 | The study evaluates gabapentin and ondansetron for postoperative nausea and does not involve vecuronium or its pharmacokinetics. |
| popPK | Ducharme_1993 | relevant | 8 | 0 | The study investigates vecuronium pharmacokinetics and reports that parameters like clearance and volume of distribution were derived, but no specific numeric values are provided in the extracted evidence. |
| popPK | Empey_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of phenytoin, not vecuronium. |
| popPK | Ezzati_2014 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexmedetomidine, not vecuronium. |
| popPK | Fahey_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Org NC45 (norcuronium), a different drug, not vecuronium. |
| popPK | Fawcett_1993 | irrelevant | 0 | 0 | The study measures recovery indices (time to twitch recovery) rather than pharmacokinetic parameters like clearance or volume, and no numeric PK values are provided. |
| popPK | Fisher_1997 | relevant | 9 | 0 | The study explicitly determines vecuronium pharmacokinetics in humans and fits a PK model, but the specific numeric PK parameter values (CL, V, etc.) are not listed in the provided text. |
| popPK | Fisher_1997_2 | relevant | 8 | 1 | The study describes fitting pharmacokinetic models to determine PK/PD parameters for vecuronium, but the specific numeric values for clearance, volume, or rate constants are not listed in the provided text or abstract. |
| popPK | Flores-Pérez_2022 | irrelevant | 0 | 0 | The paper is a review of midazolam pharmacokinetics and does not report quantitative PK parameters for vecuronium. |
| popPK | Fortier_2001 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study measuring potency (EC50) and sensitivity in rat hemidiaphragms, not a pharmacokinetic study of vecuronium disposition. |
| popPK | Fragen_1983 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Garland_1998 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of receptor binding/antagonism, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Greenberg_2017 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of dexmedetomidine, not vecuronium. |
| popPK | Groenendaal_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of morphine in rats, not vecuronium. |
| popPK | Grześkowiak_2023 | irrelevant | 1 | 0 | The study focuses on rocuronium and sugammadex; vecuronium is only mentioned as another drug that can be reversed, not modeled or measured. |
| popPK | Guignard_2000 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Hammer_2008 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of fenoldopam, and vecuronium is only mentioned as a neuromuscular blocker used for anesthesia maintenance, not as the subject of the PK analysis. |
| popPK | Hernández-Gago_2026 | irrelevant | 0 | 0 | The paper is a systematic review of dosing strategies in obese pediatric patients and does not report any pharmacokinetic data for vecuronium. |
| popPK | Hood_1995 | irrelevant | 0 | 0 | no_text gate: only 57 chars of text extracted (&lt; 400) |
| popPK | Hostler_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, not vecuronium. |
| popPK | Hsu_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lidocaine, not vecuronium. |
| popPK | Ishii_1991 | relevant | 5 | 0 | The study reports the use of a population pharmacokinetic model for vecuronium in humans and mentions significant changes in parameters, but no specific numeric values are provided in the extracted evidence. |
| popPK | Jaklitsch_1990 | irrelevant | 0 | 0 | This is a simulation study of pharmacodynamic endpoints (twitch depression, heart rate) rather than a study reporting original quantitative PK parameters like CL or V for vecuronium. |
| popPK | Kaullen_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the investigational drug CW002, not vecuronium. |
| popPK | Kim_2016 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for piperacillin and tazobactam, not vecuronium, which is only mentioned as an excluded concomitant medication. |
| popPK | Kleiber_2017 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of clonidine, not vecuronium. |
| popPK | Lee_2022 | irrelevant | 0 | 0 | The paper describes a vital signs database for surgical patients and contains no pharmacokinetic data or parameters for vecuronium. |
| popPK | Lynam_1988 | relevant | 8 | 0 | The study reports a two-compartment PK model for vecuronium in humans, but the specific numeric parameter values (CL, V, t1/2) are not present in the provided evidence, likely residing in tables or figures not included. |
| popPK | Mishra_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic/mechanistic investigation of H2 antagonist interactions with vecuronium, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2). |
| popPK | Mol_1992 | relevant | 6 | 0 | The study reports a compartmental pharmacokinetic model for vecuronium in an isolated rat liver, but the specific numeric parameter values (CL, V, Q, ka, half-life) are not provided in the extracted evidence. |
| popPK | Mostoller_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sugammadex, with vecuronium used only as a comparator agent to induce neuromuscular block. |
| PGx | Nagashima_2005 | not_relevant | 0 | 0 | The study investigates in vitro drug-drug interactions affecting lidocaine metabolism and does not report pharmacogenomic effects on vecuronium PK/PD parameters. |
| PGx | Neidhardt_1992 | not_relevant | 0 | 0 | The paper discusses an analgesic strategy for tympanoplasties and only mentions vecuronium as part of the induction regimen, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Nomura_1992 | relevant | 9 | 0 | The study reports vecuronium pharmacokinetics in humans, but specific numeric parameter values are not included in the provided evidence. |
| popPK | OHara_1997 | irrelevant | 2 | 0 | The study focuses on a control algorithm for vecuronium administration during liver transplantation and mentions two-compartment modeling for controller design, but no specific quantitative PK parameter values (CL, V, etc.) are provided in the evidence. |
| popPK | Okada_2015 | irrelevant | 0 | 0 | The study measures neuromuscular function (tugging force) as a pharmacodynamic outcome in mice and does not report pharmacokinetic parameters (CL, V, etc.) for vecuronium. |
| popPK | Patel_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of urocortins in sheep, not vecuronium. |
| popPK | Ploeger_2009 | irrelevant | 4 | 0 | The study focuses on sugammadex PK/PD modeling using vecuronium as a comparator/predicted target, with no original vecuronium PK parameter values provided in the evidence. |
| popPK | Proost_2006 | irrelevant | 0 | 0 | The paper is a mathematical erratum regarding a correction to an equation in a previous publication and contains no pharmacokinetic data for vecuronium. |
| popPK | Purohit_2007 | irrelevant | 0 | 0 | This is a mechanistic in vitro study of receptor binding kinetics, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution for vecuronium. |
| popPK | Redai_1995 | irrelevant | 0 | 0 | no_text gate: only 100 chars of text extracted (&lt; 400) |
| popPK | Reich_2004 | relevant | 10 | 3 | Reports PK parameters (CL, V, t1/2) for vecuronium in neonates, but specific numeric values are not listed in the provided abstract text. |
| popPK | Rimaniol_1996 | irrelevant | 0 | 0 | no_text gate: only 160 chars of text extracted (&lt; 400) |
| popPK | Romero_2008_PAGE | irrelevant | 1 | 0 | This is a simulation study using published parameters from other papers, not an original pharmacokinetic study reporting new quantitative disposition values for vecuronium. |
| popPK | Shanks_1995 | irrelevant | 5 | 0 | The paper reports effect compartment rate constants (keo) rather than standard systemic PK disposition parameters (CL, V) for vecuronium, and the specific numeric values are stated to be derived from "published values" rather than provided in this text. |
| popPK | Shanks_1997 | irrelevant | 0 | 0 | The paper is a simulation study using pre-existing PK parameters to model neuromuscular blockade, and no new quantitative vecuronium PK parameter values are presented in the evidence. |
| popPK | Shekar_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of antibiotics, sedatives, and analgesics (e.g., morphine, midazolam, vancomycin) during ECMO, and vecuronium is not mentioned or studied. |
| popPK | Shin_2014 | irrelevant | 0 | 0 | The study analyzes the pharmacodynamics of sevoflurane for recovery from anesthesia, and vecuronium is only used as a co-administered neuromuscular blocking agent without any PK parameter reporting. |
| popPK | Smith_1988 | irrelevant | 1 | 0 | This study reports potency (ED90) rather than population pharmacokinetic parameters (clearance, volume, half-life). |
| PGx | Tanaka_2006 | not_relevant | 0 | 0 | The paper investigates the metabolic interaction between ropivacaine and premedications (including vecuronium) but does not report a pharmacogenomic effect on vecuronium's pharmacokinetics or pharmacodynamics. |
| popPK | Tang_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, with vecuronium only mentioned as a maintenance agent and no PK parameters reported for it. |
| popPK | Viviand_1993 | irrelevant | 1 | 0 | The paper is a general review of TIVA techniques and mentions vecuronium only as an example of a suitable agent, without reporting any original quantitative pharmacokinetic parameters. |
| popPK | Warwick_1998 | irrelevant | 0 | 0 | no_text gate: only 149 chars of text extracted (&lt; 400) |
| popPK | Wildschut_2012 | irrelevant | 0 | 0 | The paper is a review discussing general drug disposition in pediatric ECMO patients and does not report specific quantitative pharmacokinetic parameters for vecuronium. |
| popPK | Wright_1994 | irrelevant | 4 | 0 | The study reports pharmacodynamic recovery half-lives and effect-site concentrations but does not report systemic disposition parameters (CL, Vd, central clearance) or a compartmental PK model for vecuronium. |
| popPK | Wright_2004 | relevant | 8 | 2 | The study reports pharmacokinetic modeling of vecuronium in humans, but the abstract only provides the relative change in clearance (138% increase) without listing specific baseline numeric values for CL, V, or ka. |
| popPK | Xue_1997_2 | relevant | 9 | 2 | The study reports compartmental PK parameters (Vc, Vdss, T1/2, Cl) for vecuronium in humans, but specific numeric values are described qualitatively in the abstract rather than presented in the provided text. |
| popPK | Yajima_1990 | irrelevant | 2 | 0 | Vecuronium is only a comparator/probe agent, with no numeric PK parameters for vecuronium provided in the text. |
| popPK | Zhang_2003 | relevant | 10 | 2 | The paper reports on a population PK/PD model for vecuronium (relevant) but provides only methodological comparisons and qualitative descriptions of performance rather than listing specific quantitative parameter values (extractability is low as numbers are likely in tables or results not fully transcribed in the abstract, though the study itself is a PK study). |
| popPK | Zhou_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of CYP probe drugs (midazolam, diclofenac, dextromethorphan, chlorzoxazone) in rats, not vecuronium. |
| popPK | Zwiers_2011 | irrelevant | 2 | 0 | The study focuses on the binding affinity of vecuronium to sugammadex (k_ass) and displacement modeling, not reporting primary population pharmacokinetic parameters (CL, V, t1/2) for vecuronium itself. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |
| popPK | van_1997 | irrelevant | 0 | 0 | The study focuses on rocuronium, not vecuronium, and reports pharmacokinetic parameters only for rocuronium. |
| popPK | van_1998 | irrelevant | 2 | 0 | The paper proposes a methodological model for simulations and states that estimates are within SD of standard parameters, but does not report original quantitative numeric PK parameter values for vecuronium. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvecuronium%5D&amp;body=Drug%3A%20vecuronium%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vecuronium%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 03:19 UTC</sub>
