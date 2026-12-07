<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Terpinolene&quot;}]"></div>

# Terpinolene

- **generic name:** Terpinolene
- **T3DB:** [T3D4927](http://www.t3db.ca/toxins/T3D4927) · **PubChem:** [CID 11463](https://pubchem.ncbi.nlm.nih.gov/compound/11463)

## About

Terpinolene is found in allspice. Terpinolene is a constituent of many essential oils e.g. Citrus, Mentha, Juniperus, Myristica species Parsnip oil (Pastinaca sativa) is a major source (40-70%). …

- **Category:** Household Toxin, Food Toxin, Natural Toxin, Plant Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4927">T3DB T3D4927</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 586-62-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:9457">ChEBI 9457</a></small></p>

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
| 2026-12-06 19:57 | 9:57 | 0/0/0 | 0/0/0 | 0/0/0 | 286,556/12,439 | ollama / glm-5.3-flash | 9 | 1/8 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 41 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chin_2026.pdf` | Chin SY et al., Development and prospective validation…, Food and chemical toxicolog… (2026) | popPK | 6 | [10.1016/j.fct.2026.116169](https://doi.org/10.1016/j.fct.2026.116169) | [42162657](https://pubmed.ncbi.nlm.nih.gov/42162657) | Terpinolene toxicokinetics is compared to limonene in a human TK read-across study, but no numeric TK parameters for terpinolene appear in the evidence provided. |
| `Mahawer_2026.pdf` | Mahawer SK et al., Comparative Evaluation of Nematicidal a…, Chemistry & biodiversity (2026) | pd | 4 | [10.1002/cbdv.202501577](https://doi.org/10.1002/cbdv.202501577) | [41212904](https://www.ncbi.nlm.nih.gov/pubmed/41212904) | metadata signals extractable PD data (IC50) |
| `Visakh_2023.pdf` | Visakh NU et al., Extraction and chemical characterisatio…, Waste management (New York,… (2023) | pd | 4 | [10.1016/j.wasman.2023.06.030](https://doi.org/10.1016/j.wasman.2023.06.030) | [37384969](https://www.ncbi.nlm.nih.gov/pubmed/37384969) | metadata signals extractable PD data (IC50) |
| `Yoshida_2008.pdf` | Yoshida N et al., Inhibitory effects of terpenoids on mul…, Drug metabolism and disposi… (2008) | pgx | 7 | [10.1124/dmd.107.019513](https://doi.org/10.1124/dmd.107.019513) | [18436619](https://www.ncbi.nlm.nih.gov/pubmed/18436619) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |

<sub>queue written 2026-12-06 19:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agus_2018 | irrelevant | 0 | 5 | This is an in vitro cytotoxicity/apoptosis study in yeast (S. pombe); IC50/LC50 are toxicity endpoints, not toxicokinetic parameters (no half-life, rate constants, partition coefficients, clearance, or disposition model for terpinolene). |
| popPK | Benelli_2018 | irrelevant | 0 | 0 | Terpinolene appears only as a minor component of a hemp essential oil tested for insecticidal toxicity, with no toxicokinetic parameters for it. |
| popPK | Cal_2008 | irrelevant | 1 | 1 | Terpinolene is only a penetration enhancer; kinetic parameters belong to indomethacin, not terpinolene, and no numeric terpinolene values appear. |
| popPK | Chang_2012 | irrelevant | 2 | 5 | This is an insecticidal toxicity (LD50) study with no toxicokinetic parameters (no half-life, rate constants, partitioning, or disposition data) for terpinolene, and terpinolene appears only among many tested constituents; LD50 values are given but are efficacy/toxicity endpoints, not kinetic parameters. |
| popPK | Chin_2026 | relevant | 6 | 2 | Terpinolene toxicokinetics is compared to limonene in a human TK read-across study, but no numeric TK parameters for terpinolene appear in the evidence provided. |
| popPK | Chiu_2017 | irrelevant | 1 | 3 | This is an acute toxicity (LC50 dose-mortality) study in mountain pine beetles, not a toxicokinetic study; terpinolene's LC50 (&gt;500 µL/L) is present but it is a lethality benchmark, not a kinetic parameter. |
| popPK | Das_2025 | irrelevant | 1 | 1 | Terpinolene is only a component of an essential oil in an antifungal efficacy study; no kinetic parameters for terpinolene are reported. |
| popPK | Ferreira_2026 | irrelevant | 0 | 2 | This is an insecticidal toxicity study in Aedes aegypti larvae reporting lethal concentrations (LC50) and histological/immunological endpoints, with no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) — LC50 is a dose-response toxicity metric, not a kinetic parameter. |
| popPK | Keeling_2013 | irrelevant | 3 | 1 | Terpinolene appears only as one substrate in an insect P450 substrate screen; no numeric kinetic values (Km/Vmax) are present in the evidence, likely residing in figures/tables not provided. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | Terpinolene is only used as an internal standard; kinetic parameters reported are for camphor, not terpinolene. |
| popPK | Li_2025 | irrelevant | 0 | 5 | This is an acaricidal efficacy study; the LC50 is a lethality endpoint, not a toxicokinetic parameter (no absorption, distribution, metabolism or elimination kinetics for terpinolene), even though the LC50 value (6.60 mg/mL) itself is fully readable in the text. |
| popPK | Liang_2018 | irrelevant | 0 | 0 | This is an insecticidal efficacy study reporting LC50 toxicity values, not toxicokinetic parameters; terpinolene's activity data are effect endpoints without any kinetic modeling or disposition parameters. |
| popPK | Mahawer_2026 | irrelevant | 0 | 0 | Terpinolene appears only as an EO constituent in nematicidal/phytotoxic bioassays with no toxicokinetic parameters; LC50/IC50 are toxicity endpoints, not kinetic values. |
| popPK | Mahmoudvand_2016 | irrelevant | 0 | 0 | Terpinolene appears only as a GC/MS constituent of the essential oil; no kinetic parameters for terpinolene itself are reported. |
| popPK | Mitić_2021 | irrelevant | 1 | 1 | Terpinolene appears only as a volatile component of the essential oil; no kinetic parameters for terpinolene are reported. |
| popPK | Muturi_2019 | irrelevant | 1 | 0 | Mosquito larval toxicity (LC50) study of essential oil constituents including terpinolene, but no toxicokinetic parameters are reported. |
| popPK | Oliveira_2024 | irrelevant | 0 | 0 | Terpinolene appears only as an EO constituent (57.75%) with in-silico docking predictions; the paper reports insecticidal LD50/LT50 of essential oils, not any toxicokinetic parameters of terpinolene itself. |
| popPK | Pacheco_2022 | irrelevant | 0 | 0 | Terpinolene appears only as one terpene tested in anthelmintic efficacy assays against ivermectin resistance; no toxicokinetic parameters (half-life, rate constants, partition coefficients, clearance) for terpinolene are reported, and the quantified LC50 values concern ivermectin combinations. |
| popPK | Pavela_2018 | irrelevant | 0 | 0 | Terpinolene is only tested as a larvicidal insecticide against mosquito larvae (LC50 toxicity data), not a toxicokinetic parameter. |
| popPK | Pavela_2020 | irrelevant | 0 | 0 | Terpinolene appears only as an essential-oil component in an insecticidal toxicity study; no toxicokinetic parameters for terpinolene are reported. |
| popPK | Perumalsamy_2009 | irrelevant | 0 | 0 | This is a larvicidal efficacy (toxicity) study with LC50 mortality endpoints for terpinolene against mosquito larvae, not toxicokinetic parameters; LC50 values are not shown numerically in the evidence. |
| popPK | Politi_2017 | irrelevant | 0 | 0 | Terpinolene appears only as a component of an insecticidal essential oil with toxicity testing of the whole oil; no kinetic parameters (half-life, rate constants, partition coefficients, etc.) for terpinolene are reported. |
| popPK | Ribeiro_2015 | irrelevant | 0 | 0 | Terpinolene appears only as a minor essential oil constituent identified by GC-MS; no kinetic parameters for it are reported. |
| popPK | Shuai_2022 | irrelevant | 0 | 0 | Terpinolene appears only as a minor GC-MS constituent of the essential oil; all pharmacokinetic parameters (Tmax, Cmax, CL, AUC) belong to temozolomide, not terpinolene. |
| popPK | Sindhu_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Soni_2016 | irrelevant | 0 | 0 | Terpinolene appears only as an essential-oil constituent percentage; no kinetic parameter (half-life, rate constants, clearance, partition coefficients) for terpinolene is reported. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | This is a phytochemistry review of Peucedanum decursivum mentioning terpenes only in passing, with no kinetic parameters for terpinolene. |
| popPK | Visakh_2023 | irrelevant | 0 | 0 | Terpinolene appears only as a GC-MS constituent of an essential oil tested for insecticidal/antioxidant activity; no toxicokinetic parameters (half-life, rate constants, partition coefficients, etc.) for terpinolene are reported. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | This is an insecticidal fumigation toxicity/oviposition study in Phthorimaea operculella (LC50/LC90 dose-response), with no toxicokinetic parameters (no half-life, clearance, partition, rate constants) for terpinolene. |
| PGx | Yoshida_2008 | not_relevant | 0 | 0 | Terpinolene tested as a transporter inhibitor in vitro, not a pharmacogenomic effect on its PK/PD. |
| popPK | You_2015 | irrelevant | 0 | 0 | This is an insecticidal/repellent bioassay of an essential oil; terpinolene appears only as an oil constituent (13.92% peak area), with no toxicokinetic parameter for it. |
| popPK | Yu_2013 | irrelevant | 0 | 0 | Terpinolene appears only as a minor constituent of rosemary essential oil; the LC50/LD50 values concern the whole oil and mosquitoes/mice, not terpinolene toxicokinetics. |
| popPK | Zahiruddin_2022 | irrelevant | 3 | 1 | Terpinolene is only one minor metabolite of the formulation; the pharmacokinetic parameters (Tmax etc.) are reported for phenethyl alcohol, and any terpinolene-specific values would live in figures/supplementary pattern-recognition data not provided. |
| popPK | Zhang_2017 | irrelevant | 2 | 2 | Terpinolene appears only as a fumigant toxicity comparator in houseflies; LC50 values reported are for other compounds, and no kinetic (ADME) parameters for terpinolene are given. |
| popPK | da_2016 | irrelevant | 1 | 2 | Terpinolene is only an essential-oil constituent tested for larvicidal potency (LC50), not a toxicokinetic study, and no kinetic parameters are reported. |
| popPK | de_2022 | irrelevant | 0 | 0 | Terpinolene appears only as a constituent of an essential oil tested for larvicidal activity; no toxicokinetic parameters for terpinolene itself are reported. |
| popPK | de_2022_2 | irrelevant | 0 | 0 | Terpinolene appears only as an essential oil constituent (22.23% of M. floribunda oil); no kinetic parameters of any kind for terpinolene are reported. |
| popPK | de_2022_3 | irrelevant | 0 | 0 | Terpinolene is only a minor constituent of the essential oil; all kinetic parameters (LC50/LD50) belong to PcLEO/BMDB, not a toxicokinetic parameter of terpinolene. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bterpinolene%5D&amp;body=Drug%3A%20terpinolene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_terpinolene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
