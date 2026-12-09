<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01B&quot;,&quot;href&quot;:&quot;atc/L01B.md&quot;},{&quot;label&quot;:&quot;cytarabine&quot;}]"></div>

# cytarabine

- **generic name:** cytarabine
- **ATC codes:** `L01BC01`, `L01XY01`
- **DrugBank:** [DB00987](https://go.drugbank.com/drugs/DB00987) · **PubChem:** [CID 6253](https://pubchem.ncbi.nlm.nih.gov/compound/6253)
- **molar mass:** 243.2166 g/mol (C9H13N3O5) — DrugBank
- **groups:** approved, investigational

## About

Cytarabine is a pyrimidine analogue used to manage various forms of leukemia, lymphoma, and myelodysplastic syndrome. The medication is administered via intravenous, subcutaneous, or intrathecal injection. It is a globally recognized essential medicine and is approved for medical use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q180983](https://www.wikidata.org/wiki/Q180983), [Wikipedia](https://en.wikipedia.org/wiki/Cytarabine?oldid=1382961575) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cytarabine | parent | 243.217 | C9H13N3O5 | DrugBank | [6253](https://pubchem.ncbi.nlm.nih.gov/compound/6253) | Wang_2019 |
| Ara-U | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [HAMIMED_2022_PAGE_reference](drugs/drug_cytarabine/Cytarabine_HAMIMED2022_reference.md) | — | parent + metabolite (no model) | 0 | Mourad HAMIMED et al., Population pharmacokinetics of cytarabi…, PAGE (2022) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Wang_2019_nlmixr2lib_cpx351](drugs/drug_cytarabine/Cytarabine_Wang2019_nlmixr2lib_cpx351.md) | — | 2-compartment (no model) | 4 | Wang Q et al., Population Pharmacokinetics and Exposur…, Journal of clinical pharmac… (2019) | [10.1002/jcph.1366](https://doi.org/10.1002/jcph.1366) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ overall_p_value](drugs/drug_cytarabine/Cytarabine_Wang2019_overall_p_value.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ total_cytarabine](drugs/drug_cytarabine/Cytarabine_Wang2019_total_cytarabine.md) | — | 1-compartment (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Guchelaar_1998_apoptosis](drugs/drug_cytarabine/pd_Guchelaar_1998_apoptosis.md) | apoptotic cells ← cytarabine · direct sigmoid Emax (Hill) effect | — | Guchelaar HJ et al., Apoptosis- and necrosis-inducing potent…, Cancer chemotherapy and pha… (1998) | [10.1007/s002800050788](https://doi.org/10.1007/s002800050788) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Guchelaar_1998_necrosis](drugs/drug_cytarabine/pd_Guchelaar_1998_necrosis.md) | necrotic cells ← cytarabine · direct sigmoid Emax (Hill) effect | — | Guchelaar HJ et al., Apoptosis- and necrosis-inducing potent…, Cancer chemotherapy and pha… (1998) | [10.1007/s002800050788](https://doi.org/10.1007/s002800050788) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Quartino_2005_PAGE_response](drugs/drug_cytarabine/pd_Quartino_2005_PAGE_response.md) | response ← cytosine arabinoside · direct Emax (saturable) effect | — | A. Quartino et al., Population Based Pharmacodynamics for I…, PAGE (2005) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cook_2018_ACoP_2_platelet](drugs/drug_cytarabine/pd_Cook_2018_ACoP_2_platelet.md) | thrombocytopenia ← cytarabine plus daunorubicin · direct sigmoid Emax (Hill) effect | — | Sarah F. Cook et al., Population pharmacokinetic-pharmacodyna… (2018) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cytarabine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` substrate | DrugBank actor |
| distribution | blood | `SLC29A1` substrate | DrugBank actor |
| distribution | liver | `SLC29A1` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | `SLC22A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC10 (substrate), CDA (substrate), DCK (substrate), DCTD (substrate), DNA (cross-linking/alkylation), NT5E (substrate), POLB (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:09 | 0:17 | 0/4/0 | 4/0/0 | 0/0/0 | 5,328/2,008 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 53 matched, 20 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 4  ·  extracted 0  ·  needs review 0  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agarwal_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of venetoclax, with cytarabine only serving as a comparator therapy without any reported PK parameters for cytarabine itself. |
| popPK | Auger-Quittet_2014 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical outcomes (survival, response) and does not report pharmacokinetic parameters for cytarabine. |
| popPK | Badawi_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of venetoclax, with cytarabine only mentioned as a co-administered drug. |
| PD | Badawi_2024 | not_relevant | 0 | 0 | The paper analyzes the pharmacokinetics and exposure-response relationships of venetoclax, not cytarabine. |
| popPK | Cook_2018_ACoP | relevant | 8 | 1 | The study develops a population PK-PD model for cytarabine (as a component of CPX-351) in humans, but the specific numeric PK parameters (CL, V, etc.) are not listed in the abstract; only PD parameters (neutrophil dynamics) and references to a separate PK model are provided. |
| popPK | Cook_2018_ACoP_2 | irrelevant | 2 | 0 | The paper reports PD parameters for thrombocytopenia (platelet dynamics) and states that PK profiles were obtained from previously developed models, without providing specific numeric PK parameters (CL, V, etc.) for cytarabine in this evidence. |
| popPK | Dahi_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of melphalan, and cytarabine is only mentioned as part of the BEAM regimen without any PK parameter reporting. |
| popPK | Guchelaar_1998 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic analysis of apoptosis and necrosis, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | HAMIMED_2022_PAGE | not_relevant | 5 | 2 | The paper identifies CDA enzyme activity (a phenotype) as a significant covariate for clearance, but reports no specific gene variants or genotypes that modify PK parameters. |
| popPK | Imai_2025 | relevant | 9 | 0 | The paper describes a population PK analysis for CPX-351 (which contains cytarabine), but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Inaba_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sorafenib, with cytarabine only mentioned as a co-administered comparator drug. |
| popPK | Jackson_2024 | irrelevant | 0 | 0 | The paper is an in-vitro radiobiology study using cytarabine as a test compound for radiosensitization, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Jost_2019_PAGE | relevant | 8 | 0 | The study develops a population PK model for cytarabine in humans, but specific numeric parameter values (CL, V, etc.) are not present in the text, likely residing in the full publication or supplementary data. |
| popPK | Jost_2020 | relevant | 8 | 2 | The study develops a population PK/PD model for cytarabine in humans, but the specific numeric parameter values for cytarabine clearance and volume are not present in the provided text (referenced in Table S1 of Supplementary Material or taken from a previous publication [34]). |
| popPK | Krogh-Madsen_2012 | relevant | 9 | 2 | The paper describes a population PK study of cytarabine, but specific numeric parameter values (like median CL or V) are not present in the provided evidence, likely residing in tables or figures not included. |
| popPK | Megías-Vericat_2019 | irrelevant | 0 | 0 | The study reports ex-vivo pharmacodynamic parameters (EC50, Emax) for cytarabine and anthracyclines, not in-vivo pharmacokinetic parameters (CL, V, etc.). |
| popPK | Nikanjam_2018 | relevant | 10 | 2 | The paper describes a population PK model for cytarabine (as part of CPX-351) in humans, but specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Ogasawara_2018_ACoP | relevant | 10 | 0 | The paper describes a population PK model for cytarabine, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text and are likely in the full paper or supplementary materials not included here. |
| popPK | Olíva_2026 | irrelevant | 0 | 0 | The study focuses on patient-reported outcomes and quality of life for quizartinib in AML, with cytarabine mentioned only as part of the background chemotherapy regimen, and no cytarabine pharmacokinetic parameters are reported. |
| popPK | Pereira-Vieira_2025 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on chemo-sensitization using EC50 values, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for cytarabine. |
| popPK | Smee_2002 | irrelevant | 0 | 0 | The paper is an in-vitro study comparing antiviral assays and does not contain pharmacokinetic data for cytarabine. |
| PD | Wang_2019 | not_relevant | 3 | 1 | The paper reports qualitative exposure-response trends using quartiles (higher exposure associated with better efficacy/lower mortality) but does not provide a formal PD model or numeric PD parameters (e.g., Emax, EC50) in the provided text. |
| popPK | Zounkova_2010 | irrelevant | 0 | 0 | The study assesses ecotoxicity and genotoxicity (EC50, MGC) in crustaceans, algae, and bacteria, not pharmacokinetic disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcytarabine%5D&amp;body=Drug%3A%20cytarabine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cytarabine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 10:16 UTC</sub>
