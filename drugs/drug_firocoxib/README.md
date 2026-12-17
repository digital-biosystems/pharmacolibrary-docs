<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;firocoxib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Firocoxib_Holland2015_reference&quot;,&quot;label&quot;:&quot;Holland_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_firocoxib/Firocoxib_Holland2015_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# firocoxib

- **generic name:** firocoxib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09217](https://go.drugbank.com/drugs/DB09217) · **PubChem:** [CID 208910](https://pubchem.ncbi.nlm.nih.gov/compound/208910)
- **molar mass:** 336.4 g/mol (C17H20O5S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Firocoxib">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| firocoxib | parent | 336.4 | C17H20O5S | DrugBank | [208910](https://pubchem.ncbi.nlm.nih.gov/compound/208910) | Holland_2015, Stock_2014, Wasfi_2015 |

## Start here

> **Holland_2015_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> healthy adult horses, n = 6. [Run it in the simulator](drugs/drug_firocoxib/Firocoxib_Holland2015_reference.md?tab=Simulation) · [record](drugs/drug_firocoxib/Firocoxib_Holland2015_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Holland_2015 · CL ·/kg</text><circle cx="273.1" cy="30.0" r="4" fill="#78909c"><title>Holland_2015 · CL ·/kg: 2.983 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Stock_2014 · CL ·/kg</text><circle cx="352.8" cy="46.0" r="4" fill="#ef6c00"><title>Stock_2014 · CL ·/kg: 8.519 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Wasfi_2015 · CL ·/kg</text><circle cx="434.0" cy="62.0" r="4" fill="#ef6c00"><title>Wasfi_2015 · CL ·/kg: 24.79 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span> | [Holland_2015_reference](drugs/drug_firocoxib/Firocoxib_Holland2015_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Holland B et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (2015) | [10.1111/jvp.12177](https://doi.org/10.1111/jvp.12177) |
| <span class="pk-rf" hidden data-species="cattle" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'T1/2K10' 6.7 h ≠…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Stock_2014_reference](drugs/drug_firocoxib/Firocoxib_Stock2014_reference.md) | — | 1-compartment (no model) | 6 | Stock ML et al., Pharmacokinetics of firocoxib in prewea…, Journal of veterinary pharm… (2014) | [10.1111/jvp.12124](https://doi.org/10.1111/jvp.12124) |
| <span class="pk-rf" hidden data-species="camelid" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (camelid), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">camelid</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Wasfi_2015_reference](drugs/drug_firocoxib/Firocoxib_Wasfi2015_reference.md) | — | 1-compartment (no model) | 3 | Wasfi IA et al., Pharmacokinetics and metabolism study o…, Journal of chromatography.… (2015) | [10.1016/j.jchromb.2014.10.021](https://doi.org/10.1016/j.jchromb.2014.10.021) |
| <span class="pk-rf" hidden data-species="cattle" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wagner_2021_reference](drugs/drug_firocoxib/Firocoxib_Wagner2021_reference.md) | — | 1-compartment (no model) | 0 | Wagner SA et al., Pharmacokinetics of oral firocoxib in u…, Journal of veterinary pharm… (2021) | [10.1111/jvp.12971](https://doi.org/10.1111/jvp.12971) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span> | [Holland_2015_PGE2](drugs/drug_firocoxib/pd_Holland_2015_PGE2.md) | PGE2 inhibition (COX-2 inhibition) ← firocoxib · direct Emax (saturable) effect | — | Holland B et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (2015) | [10.1111/jvp.12177](https://doi.org/10.1111/jvp.12177) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 12:50 | 9:24 | 3/1/0 | 1/0/0 | 0/0/0 | 218,871/37,092 | einfracz / qwen4.0-35b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 42 returned
- **screened:** 15  ·  **relevant:** 12
- **records:** 4  ·  extracted 1  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Holland_2015.pdf` | Holland B et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (2015) | popPK | 9 | [10.1111/jvp.12177](https://doi.org/10.1111/jvp.12177) | [25378135](https://pubmed.ncbi.nlm.nih.gov/25378135) | The study reports quantitative PK parameters (half-life, volume of distribution, clearance, bioavailability) for firocoxib in horses, though some values may be in figures/tables not fully provided. |
| `Kvaternick_2007.pdf` | Kvaternick V et al., Pharmacokinetics and metabolism of oral…, Journal of veterinary pharm… (2007) | popPK | 9 | [10.1111/j.1365-2885.2007.00840.x](https://doi.org/10.1111/j.1365-2885.2007.00840.x) | [17472652](https://pubmed.ncbi.nlm.nih.gov/17472652) | Reports quantitative PK parameters (Vd, clearance, half-life, AUC, bioavailability, Cmax) for firocoxib in horses; some parameters like CL and Vd are given but full compartmental model parameters may be limited. |
| `Letendre_2008.pdf` | Letendre LT et al., Pharmacokinetics of firocoxib after adm…, American journal of veterin… (2008) | popPK | 9 | [10.2460/ajvr.69.11.1399](https://doi.org/10.2460/ajvr.69.11.1399) | [18980421](https://pubmed.ncbi.nlm.nih.gov/18980421) | This is a dedicated PK study of firocoxib in horses with quantitative clearance, Vss, half-life, and renal clearance values reported in the abstract text. |
| `Stock_2014.pdf` | Stock ML et al., Pharmacokinetics of firocoxib in prewea…, Journal of veterinary pharm… (2014) | popPK | 9 | [10.1111/jvp.12124](https://doi.org/10.1111/jvp.12124) | [24708198](https://pubmed.ncbi.nlm.nih.gov/24708198) | The abstract reports quantitative PK parameters (CL, Vss, T1/2, Cmax, Tmax, bioavailability) for firocoxib in calves, though some values may be in tables/figures not fully provided. |
| `Wasfi_2015.pdf` | Wasfi IA et al., Pharmacokinetics and metabolism study o…, Journal of chromatography.… (2015) | popPK | 9 | [10.1016/j.jchromb.2014.10.021](https://doi.org/10.1016/j.jchromb.2014.10.021) | [25463193](https://pubmed.ncbi.nlm.nih.gov/25463193) | The paper reports quantitative PK parameters (t1/2β, CLT, VSS) for firocoxib in camels after IV administration, and all numeric values are present in the provided evidence. |
| `Wilson_2017.pdf` | Wilson KE et al., Pharmacokinetics of firocoxib after int…, Journal of veterinary pharm… (2017) | popPK | 9 | [10.1111/jvp.12410](https://doi.org/10.1111/jvp.12410) | [28456000](https://pubmed.ncbi.nlm.nih.gov/28456000) | Noncompartmental PK parameters (half-life, Vss, clearance) with numeric values are directly reported in the evidence text for firocoxib in neonatal foals. |
| `Hovanessian_2014.pdf` | Hovanessian N et al., Pharmacokinetics and safety of firocoxi…, Journal of veterinary pharm… (2014) | popPK | 7 | [10.1111/jvp.12082](https://doi.org/10.1111/jvp.12082) | [24749691](https://pubmed.ncbi.nlm.nih.gov/24749691) | The study reports PK of firocoxib in neonatal foals but only a terminal half-life (~11 h) is mentioned in the abstract; full numeric PK parameters (CL, Vd, Cmax, AUC, etc.) are likely in tables/figures not provided in the evidence. |
| `Kleinhenz_2020.pdf` | Kleinhenz MD et al., Pharmacokinetics and tissue concentrati…, Journal of veterinary pharm… (2020) | popPK | 7 | [10.1111/jvp.12864](https://doi.org/10.1111/jvp.12864) | [32266983](https://pubmed.ncbi.nlm.nih.gov/32266983) | The abstract reports some PK values (half-life, Cmax, Tmax, bioavailability) but full NCA parameters (CL, Vd, AUC) are likely in tables/figures not included in the evidence. |
| `Kongara_2023.pdf` | Kongara K et al., Pharmacokinetics and effect on renal fu…, New Zealand veterinary jour… (2023) | popPK | 7 | [10.1080/00480169.2023.2232337](https://doi.org/10.1080/00480169.2023.2232337) | [37409352](https://pubmed.ncbi.nlm.nih.gov/37409352) | PK study of firocoxib in lambs with non-compartmental analysis; half-life and Vd values are reported in the abstract, but CL, Cmax, Tmax, and AUC values appear to be in tables/figures not included in the evidence. |
| `McCann_2005.pdf` | McCann ME et al., In vitro effects and in vivo efficacy o…, American journal of veterin… (2005) | popPK | 7 | [10.2460/ajvr.2005.66.1278](https://doi.org/10.2460/ajvr.2005.66.1278) | [16111170](https://pubmed.ncbi.nlm.nih.gov/16111170) | The abstract reports quantitative PK values (bioavailability, clearance, half-life) for firocoxib in cats, but volume of distribution and other compartmental parameters may reside in the full paper/tables not provided here. |
| `Stuart_2019.pdf` | Stuart AK et al., Pharmacokinetics and bioavailability of…, Journal of veterinary pharm… (2019) | popPK | 7 | [10.1111/jvp.12795](https://doi.org/10.1111/jvp.12795) | [31435966](https://pubmed.ncbi.nlm.nih.gov/31435966) | The study reports PK parameters (Cmax, Tmax, half-life, bioavailability) for firocoxib in goats, but full compartmental parameters (CL, Vd, AUC) are likely in tables/figures not included in the extracted evidence. |
| `Gardhouse_2022.pdf` | Gardhouse S et al., Pharmacokinetics and ex vivo pharmacody…, American journal of veterin… (2022) | popPK | 6 | [10.2460/ajvr.21.11.0177](https://doi.org/10.2460/ajvr.21.11.0177) | [35930777](https://pubmed.ncbi.nlm.nih.gov/35930777) | Non-compartmental PK parameters (t½, MRT, Cmax, Tmax) are reported in the abstract, but key disposition parameters like AUC, clearance, and volume of distribution are not explicitly provided in the extracted evidence. |
| `Knych_2014.pdf` | Knych HK et al., Detection and pharmacokinetics of three…, Equine veterinary journal (2014) | popPK | 6 | [10.1111/evj.12211](https://doi.org/10.1111/evj.12211) | [24393414](https://pubmed.ncbi.nlm.nih.gov/24393414) | The study reports PK of firocoxib in horses using noncompartmental analysis, but only half-life values are provided in the evidence; other parameters (CL, Vd, AUC, Cmax, Tmax) are likely in tables/figures not included here. |
| `Kottwitz_2024.pdf` | Kottwitz J et al., SINGLE-DOSE, MULTIPLE-DOSE, AND THERAPE…, Journal of zoo and wildlife… (2024) | popPK | 6 | [10.1638/2022-0118](https://doi.org/10.1638/2022-0118) | [38453490](https://pubmed.ncbi.nlm.nih.gov/38453490) | The study reports PK parameters (AUC, half-life, peak concentrations) for firocoxib in Asian elephants, but full compartmental parameters (CL, V, Q) likely reside in tables not included in the extracted evidence. |

<sub>queue written 2026-12-17 12:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Carmona_2026 | irrelevant | 0 | 0 | Firocoxib is merely a co-administered NSAID in a study of platelet-rich gel mediator profiles; no pharmacokinetic parameters (CL, V, t½, etc.) are reported for firocoxib. |
| popPK | Coetzee_2019 | relevant | 4 | 3 | The study reports Cmax and terminal half-life for firocoxib in sows and piglets, but no formal PK parameters (CL, V, AUC, compartmental model) are provided in the extracted evidence; full PK tables may be in supplementary material not included. |
| popPK | Cox_2012 | irrelevant | 0 | 0 | no_text gate: only 77 chars of text extracted (&lt; 400) |
| popPK | Cox_2013 | irrelevant | 3 | 2 | This is a bioequivalence/steady-state study reporting only descriptive concentration statistics (Cmax, Cmin, Cavg) without any quantitative PK parameters (CL, V, t½, ka) or compartmental modeling for firocoxib. |
| popPK | Friso_2019 | irrelevant | 0 | 0 | This is a reproductive/pharmacodynamic study of firocoxib's anti-inflammatory effects on endometrial PMNs and ovulation rates in mares; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Hovanessian_2014 | relevant | 7 | 2 | The study reports PK of firocoxib in neonatal foals but only a terminal half-life (~11 h) is mentioned in the abstract; full numeric PK parameters (CL, Vd, Cmax, AUC, etc.) are likely in tables/figures not provided in the evidence. |
| popPK | Kleinhenz_2020 | relevant | 7 | 4 | The abstract reports some PK values (half-life, Cmax, Tmax, bioavailability) but full NCA parameters (CL, Vd, AUC) are likely in tables/figures not included in the evidence. |
| popPK | Knapp_2013 | irrelevant | 0 | 0 | This is a clinical efficacy/toxicity trial of firocoxib as an anticancer agent in dogs with TCC; no pharmacokinetic or disposition parameters are reported. |
| popPK | Knych_2014 | relevant | 6 | 3 | The study reports PK of firocoxib in horses using noncompartmental analysis, but only half-life values are provided in the evidence; other parameters (CL, Vd, AUC, Cmax, Tmax) are likely in tables/figures not included here. |
| popPK | Kongara_2024 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| popPK | Laidlaw_2024 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| popPK | Macedo_2025 | relevant | 4 | 1 | A PK study in dogs is mentioned (Cmax comparison) but no quantitative disposition parameters (AUC, CL, V, t½, ka) are present in the provided evidence. |
| popPK | Morris_2020 | irrelevant | 2 | 1 | The study reports only Irrelevant Plasma/Urine Concentrations and Screening Limits for medication control, with no quantitative PK parameters (CL, V, t½, AUC) for firocoxib present in the evidence. |
| popPK | Ospina_2024 | irrelevant | 0 | 0 | This is a pharmacodynamic study measuring growth factor and cytokine release from platelet-rich gels after NSAID administration, not a pharmacokinetic study; no PK parameters (CL, V, t½, etc.) are reported. |
| popPK | Rangel-Nava_2019 | irrelevant | 2 | 0 | This is a narrative review of pharmacological regulation and PK parameters of firocoxib in horses; no original quantitative PK values (CL, V, t½, etc.) are presented in the evidence. |
| popPK | Stock_2015 | irrelevant | 1 | 0 | This is a clinical efficacy study on pain/stress responses in calves, not a pharmacokinetic study; no PK parameters (CL, V, t½, etc.) are reported for firocoxib. |
| popPK | Stock_2021 | irrelevant | 1 | 0 | This is a field efficacy trial comparing NSAIDs for analgesia during dehorning in calves; no pharmacokinetic disposition parameters (CL, V, t½, AUC of drug) are reported for firocoxib — only cortisol AUEC/Cmax as a pain/stress biomarker. |
| popPK | Stuart_2019 | relevant | 7 | 4 | The study reports PK parameters (Cmax, Tmax, half-life, bioavailability) for firocoxib in goats, but full compartmental parameters (CL, Vd, AUC) are likely in tables/figures not included in the extracted evidence. |
| popPK | Weeder_2026 | relevant | 7 | 4 | Non-compartmental PK of oral firocoxib in goats is reported, but the main parameter table (Table 1) is not included in the evidence; only AUC values and half-lives from the abstract are visible, with Cmax, CL, Vd, Tmax, MRT likely in the missing table. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfirocoxib%5D&amp;body=Drug%3A%20firocoxib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_firocoxib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 12:48 UTC</sub>
