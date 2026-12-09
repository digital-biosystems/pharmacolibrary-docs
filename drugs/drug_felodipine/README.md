<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C07F&quot;,&quot;href&quot;:&quot;atc/C07F.md&quot;},{&quot;label&quot;:&quot;felodipine&quot;}]"></div>

# felodipine

- **generic name:** felodipine
- **ATC codes:** `C07FB02`, `C08CA02`, `C09BB05`
- **DrugBank:** [DB01023](https://go.drugbank.com/drugs/DB01023) · **PubChem:** [CID 3333](https://pubchem.ncbi.nlm.nih.gov/compound/3333)
- **molar mass:** 384.254 g/mol (C18H19Cl2NO4) — DrugBank
- **groups:** approved, investigational

## About

Felodipine is a dihydropyridine calcium channel blocker used to treat arterial hypertension and angina pectoris. It is given orally in tablet form and is well absorbed by mouth. It is approved for medical use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q420644](https://www.wikidata.org/wiki/Q420644), [Wikipedia](https://en.wikipedia.org/wiki/Felodipine?oldid=1370369992) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| felodipine | parent | 384.254 | C18H19Cl2NO4 | DrugBank | [3333](https://pubchem.ncbi.nlm.nih.gov/compound/3333) | Fuhr_2022, Gu_2025, Henin_2012, Yang_1998 |
| dehydrofelodipine | metabolite | 382.237 | C18H17Cl2NO4 | PubChem | [62970](https://pubchem.ncbi.nlm.nih.gov/compound/62970) | Fuhr_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Fuhr_2022_nlmixr2lib](drugs/drug_felodipine/Felodipine_Fuhr2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Fuhr LM et al., A Physiologically Based Pharmacokinetic…, Pharmaceutics (2022) | [10.3390/pharmaceutics14071474](https://doi.org/10.3390/pharmaceutics14071474) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ reference](drugs/drug_felodipine/Felodipine_Fuhr2022_reference.md) | — | parent + metabolite (no model) | 3 (+3 cov.) |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stomach, duodenum, jejunum, ileum, cec…</sub> | [Gu_2025_nlmixr2lib_pbpk](drugs/drug_felodipine/Felodipine_Gu2025_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Gu (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states fundus, antrum, proximal_si, distal_si…</sub> | [Henin_2012_nlmixr2lib](drugs/drug_felodipine/Felodipine_Henin2012_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Henin (2012) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Yang_1998_reference](drugs/drug_felodipine/Felodipine_Yang1998_reference.md) | — | 1-compartment (no model) | 5 | Yang L et al., [Determination of felodipine concentrat…, Yao xue xue bao = Acta phar… (1998) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Blychert_1992_2_BP](drugs/drug_felodipine/pd_Blychert_1992_2_BP.md) | blood pressure ← felodipine · direct Emax (saturable) effect | — | Blychert E, Felodipine pharmacokinetics and plasma…, Blood pressure. Supplement (1992) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fuhr_2022_PAGE_Fel](drugs/drug_felodipine/pd_Fuhr_2022_PAGE_Fel.md) | felodipine plasma concentration ← felodipine · inhibition effect | — | Laura Maria Fuhr et al., Peeling the grapefruit – investigating…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fuhr_2022_DBP](drugs/drug_felodipine/pd_Fuhr_2022_DBP.md) | diastolic blood pressure ← felodipine · direct sigmoid Emax (Hill) effect | — | Fuhr LM et al., A Physiologically Based Pharmacokinetic…, Pharmaceutics (2022) | [10.3390/pharmaceutics14071474](https://doi.org/10.3390/pharmaceutics14071474) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fuhr_2022_HR](drugs/drug_felodipine/pd_Fuhr_2022_HR.md) | heart rate ← felodipine · direct sigmoid Emax (Hill) effect | — | Fuhr LM et al., A Physiologically Based Pharmacokinetic…, Pharmaceutics (2022) | [10.3390/pharmaceutics14071474](https://doi.org/10.3390/pharmaceutics14071474) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [van_2001_forearm_blood_flow](drugs/drug_felodipine/pd_van_2001_forearm_blood_flow.md) | forearm blood flow ← felodipine · direct Emax (saturable) effect | — | van der Lee R et al., Comparison of the time courses and pote…, Blood pressure (2001) | [10.1080/08037050152669738](https://doi.org/10.1080/08037050152669738) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=felodipine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor, `CYP3A4` substrate, `CYP3A5` substrate, `CYP3A7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCB11` substrate | DrugBank actor |
| excretion | placenta | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CACNA1C (inhibitor), CACNA1D (inhibitor), CACNA1H (inhibitor), CACNA1S (inhibitor), CACNA2D1 (inhibitor), CACNA2D2 (inhibitor), CACNB2 (inhibitor), CALM1 (other), NR3C2 (target), PDE1A (inhibitor), PDE1B (inhibitor), TNNC1 (other), TNNC2 (other).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:26 | 0:01 | 5/0/0 | 5/0/0 | 0/0/0 | 1,748/87 | einfracz / qwen3.8-27b | 9 | 4/5 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 341 matched, 139 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 0  ·  needs review 5  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_37 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bergstrand_2008_PAGE.pdf` | Martin Bergstrand et al., Modeling of gastro-intestinal tablet tr…, PAGE (2008) | popPK | 9 |  |  | The study is a mechanistic PK/PD modeling study for felodipine in humans, but the specific quantitative parameter values (CL, V, ka, etc.) are described qualitatively or by percentage changes rather than listed as explicit numeric estimates in the provided text. |
| `Blychert_1992.pdf` | Blychert E et al., Plasma concentration--effect relationsh…, Clinical pharmacology and t… (1992) | pd | 5 | [10.1038/clpt.1992.105](https://doi.org/10.1038/clpt.1992.105) | [1385566](https://www.ncbi.nlm.nih.gov/pubmed/1385566) | metadata signals extractable PD data (Emax) |
| `Ericsson_1999.pdf` | Ericsson H et al., Pharmacokinetics of new calcium channel…, Drug metabolism and disposi… (1999) | pd | 5 |  | [10220482](https://www.ncbi.nlm.nih.gov/pubmed/10220482) | metadata signals extractable PD data (Emax) |
| `Larsson_1990.pdf` | Larsson R et al., Acute and steady-state pharmacokinetics…, Journal of clinical pharmac… (1990) | pd | 5 | [10.1002/j.1552-4604.1990.tb03589.x](https://doi.org/10.1002/j.1552-4604.1990.tb03589.x) | [2243149](https://www.ncbi.nlm.nih.gov/pubmed/2243149) | metadata signals extractable PD data (Emax) |
| `Li_2026.pdf` | Li W et al., Drug-drug interactions between lopinavi…, Biochemical pharmacology (2026) | pd | 5 | [10.1016/j.bcp.2026.118012](https://doi.org/10.1016/j.bcp.2026.118012) | [42055143](https://www.ncbi.nlm.nih.gov/pubmed/42055143) | metadata signals extractable PD data (IC50) |
| `Soons_1993.pdf` | Soons PA et al., Comparative effects of felodipine, nitr…, European journal of clinica… (1993) | pd | 5 | [10.1007/BF00315467](https://doi.org/10.1007/BF00315467) | [8453956](https://www.ncbi.nlm.nih.gov/pubmed/8453956) | metadata signals extractable PD data (concentration-effect) |
| `Wade_1995.pdf` | Wade JR et al., Felodipine population dose-response and…, Clinical pharmacology and t… (1995) | pd | 5 | [10.1016/0009-9236(95)90042-X](https://doi.org/10.1016/0009-9236(95)90042-X) | [7768080](https://www.ncbi.nlm.nih.gov/pubmed/7768080) | metadata signals extractable PD data (Emax) |
| `Walsky_2005.pdf` | Walsky RL et al., Examination of 209 drugs for inhibition…, Journal of clinical pharmac… (2005) | pd | 5 | [10.1177/0091270004270642](https://doi.org/10.1177/0091270004270642) | [15601807](https://www.ncbi.nlm.nih.gov/pubmed/15601807) | metadata signals extractable PD data (IC50) |
| `Movsesian_1984.pdf` | Movsesian MA et al., Inhibition of turkey gizzard myosin lig…, European journal of pharmac… (1984) | pd | 4 | [10.1016/0014-2999(84)90204-8](https://doi.org/10.1016/0014-2999(84)90204-8) | [6207034](https://www.ncbi.nlm.nih.gov/pubmed/6207034) | metadata signals extractable PD data (IC50) |
| `Sarsero_1998.pdf` | Sarsero D et al., Human vascular to cardiac tissue select…, British journal of pharmaco… (1998) | pd | 4 | [10.1038/sj.bjp.0702045](https://doi.org/10.1038/sj.bjp.0702045) | [9776350](https://www.ncbi.nlm.nih.gov/pubmed/9776350) | metadata signals extractable PD data (IC50) |
| `van_2001.pdf` | van der Lee R et al., Comparison of the time courses and pote…, Blood pressure (2001) | pd | 4 | [10.1080/08037050152669738](https://doi.org/10.1080/08037050152669738) | [11800060](https://www.ncbi.nlm.nih.gov/pubmed/11800060) | metadata signals extractable PD data (IC50) |
| `Guo_2007.pdf` | Guo LQ et al., Different roles of pummelo furanocoumar…, Current drug metabolism (2007) | pgx | 8 | [10.2174/138920007781368917](https://doi.org/10.2174/138920007781368917) | [17691921](https://www.ncbi.nlm.nih.gov/pubmed/17691921) | metadata signals extractable PGX data (CYP3A5*3, PK/PD-context) |
| `Nagaya_2025.pdf` | Nagaya Y et al., In vitro-in vivo scaling of cytochrome…, Drug metabolism and disposi… (2025) | pgx | 8 | [10.1016/j.dmd.2025.100065](https://doi.org/10.1016/j.dmd.2025.100065) | [40199158](https://www.ncbi.nlm.nih.gov/pubmed/40199158) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Xiang_2017.pdf` | Xiang Q et al., The influence of CYP3A5*3 and BCRPC421A…, Journal of clinical pharmac… (2017) | pgx | 8 | [10.1111/jcpt.12505](https://doi.org/10.1111/jcpt.12505) | [28244604](https://www.ncbi.nlm.nih.gov/pubmed/28244604) | metadata signals extractable PGX data (CYP3A5*3, PK/PD-context) |
| `Ye_2024.pdf` | Ye F et al., Gene Polymorphisms and Drug-Drug Intera…, The Journal of pharmacology… (2024) | pgx | 8 | [10.1124/jpet.123.001767](https://doi.org/10.1124/jpet.123.001767) | [37863485](https://www.ncbi.nlm.nih.gov/pubmed/37863485) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Yuan_2020.pdf` | Yuan ZQ et al., Impact of 14 types of genetic polymorph…, International journal of cl… (2020) | pgx | 8 | [10.5414/CP203686](https://doi.org/10.5414/CP203686) | [32301702](https://www.ncbi.nlm.nih.gov/pubmed/32301702) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Bailey_2000.pdf` | Bailey DG et al., Grapefruit-felodipine interaction: effe…, Clinical pharmacology and t… (2000) | pgx | 7 | [10.1067/mcp.2000.110774](https://doi.org/10.1067/mcp.2000.110774) | [11103749](https://www.ncbi.nlm.nih.gov/pubmed/11103749) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Bailey_2004.pdf` | Bailey DG et al., Interactions between grapefruit juice a…, American journal of cardiov… (2004) | pgx | 7 | [10.2165/00129784-200404050-00002](https://doi.org/10.2165/00129784-200404050-00002) | [15449971](https://www.ncbi.nlm.nih.gov/pubmed/15449971) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Chen_2025.pdf` | Chen X et al., Inhibitory effects of nimodipine, nitre…, Biochemical pharmacology (2025) | pgx | 7 | [10.1016/j.bcp.2025.116854](https://doi.org/10.1016/j.bcp.2025.116854) | [40054784](https://www.ncbi.nlm.nih.gov/pubmed/40054784) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Fasinu_2017.pdf` | Fasinu P et al., Enhancement of the Oral Bioavailability…, AAPS PharmSciTech (2017) | pgx | 7 | [10.1208/s12249-016-0545-8](https://doi.org/10.1208/s12249-016-0545-8) | [27173987](https://www.ncbi.nlm.nih.gov/pubmed/27173987) | metadata signals extractable PGX data (CYP450, PK/PD-context) |
| `Fujita_2004.pdf` | Fujita K, Food-drug interactions via human cytoch…, Drug metabolism and drug in… (2004) | pgx | 7 | [10.1515/dmdi.2004.20.4.195](https://doi.org/10.1515/dmdi.2004.20.4.195) | [15663291](https://www.ncbi.nlm.nih.gov/pubmed/15663291) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Gomo_2011.pdf` | Gomo C et al., Pharmacokinetic interaction involving s…, Investigational new drugs (2011) | pgx | 7 | [10.1007/s10637-010-9514-3](https://doi.org/10.1007/s10637-010-9514-3) | [20706860](https://www.ncbi.nlm.nih.gov/pubmed/20706860) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hisaka_2009.pdf` | Hisaka A et al., A proposal for a pharmacokinetic intera…, Clinical pharmacokinetics (2009) | pgx | 7 | [10.2165/11317220-000000000-00000](https://doi.org/10.2165/11317220-000000000-00000) | [19743887](https://www.ncbi.nlm.nih.gov/pubmed/19743887) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Jalava_1997.pdf` | Jalava KM et al., Itraconazole greatly increases plasma c…, Clinical pharmacology and t… (1997) | pgx | 7 | [10.1016/S0009-9236(97)90191-0](https://doi.org/10.1016/S0009-9236(97)90191-0) | [9129558](https://www.ncbi.nlm.nih.gov/pubmed/9129558) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kakar_2004.pdf` | Kakar SM et al., 6'7'-Dihydroxybergamottin contributes t…, Clinical pharmacology and t… (2004) | pgx | 7 | [10.1016/j.clpt.2004.02.007](https://doi.org/10.1016/j.clpt.2004.02.007) | [15179411](https://www.ncbi.nlm.nih.gov/pubmed/15179411) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Klotz_2002.pdf` | Klotz U, Interaction potential of lercanidipine,…, Arzneimittel-Forschung (2002) | pgx | 7 | [10.1055/s-0031-1299873](https://doi.org/10.1055/s-0031-1299873) | [11963641](https://www.ncbi.nlm.nih.gov/pubmed/11963641) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Lee_2022.pdf` | Lee SG et al., Inhibitory effect of 20(S)-protopanaxad…, Biomedicine & pharmacothera… (2022) | pgx | 7 | [10.1016/j.biopha.2022.113514](https://doi.org/10.1016/j.biopha.2022.113514) | [36076601](https://www.ncbi.nlm.nih.gov/pubmed/36076601) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Malhotra_2001.pdf` | Malhotra S et al., Seville orange juice-felodipine interac…, Clinical pharmacology and t… (2001) | pgx | 7 | [10.1067/mcp.2001.113185](https://doi.org/10.1067/mcp.2001.113185) | [11180034](https://www.ncbi.nlm.nih.gov/pubmed/11180034) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Ohno_2007.pdf` | Ohno Y et al., General framework for the quantitative…, Clinical pharmacokinetics (2007) | pgx | 7 | [10.2165/00003088-200746080-00005](https://doi.org/10.2165/00003088-200746080-00005) | [17655375](https://www.ncbi.nlm.nih.gov/pubmed/17655375) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Paine_2006.pdf` | Paine MF et al., A furanocoumarin-free grapefruit juice…, The American journal of cli… (2006) | pgx | 7 | [10.1093/ajcn/83.5.1097](https://doi.org/10.1093/ajcn/83.5.1097) | [16685052](https://www.ncbi.nlm.nih.gov/pubmed/16685052) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Pea_2001.pdf` | Pea F et al., Pharmacokinetic aspects of treating inf…, Clinical pharmacokinetics (2001) | pgx | 7 | [10.2165/00003088-200140110-00004](https://doi.org/10.2165/00003088-200140110-00004) | [11735605](https://www.ncbi.nlm.nih.gov/pubmed/11735605) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Sahi_2003.pdf` | Sahi J et al., Avasimibe induces CYP3A4 and multiple d…, The Journal of pharmacology… (2003) | pgx | 7 | [10.1124/jpet.103.050526](https://doi.org/10.1124/jpet.103.050526) | [12766253](https://www.ncbi.nlm.nih.gov/pubmed/12766253) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Snyder_2014.pdf` | Snyder BD et al., Evaluation of felodipine as a potential…, European journal of clinica… (2014) | pgx | 7 | [10.1007/s00228-014-1716-8](https://doi.org/10.1007/s00228-014-1716-8) | [25028073](https://www.ncbi.nlm.nih.gov/pubmed/25028073) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Sridhar_2014.pdf` | Sridhar V et al., Evaluation of first-pass cytochrome P45…, Phytotherapy research : PTR (2014) | pgx | 7 | [10.1002/ptr.5040](https://doi.org/10.1002/ptr.5040) | [23881850](https://www.ncbi.nlm.nih.gov/pubmed/23881850) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Takanaga_2000.pdf` | Takanaga H et al., Pharmacokinetic analysis of felodipine-…, British journal of clinical… (2000) | pgx | 7 | [10.1046/j.1365-2125.2000.00140.x](https://doi.org/10.1046/j.1365-2125.2000.00140.x) | [10606837](https://www.ncbi.nlm.nih.gov/pubmed/10606837) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Walsky_2004.pdf` | Walsky RL et al., Validated assays for human cytochrome P…, Drug metabolism and disposi… (2004) | pgx | 7 | [10.1124/dmd.32.6.647](https://doi.org/10.1124/dmd.32.6.647) | [15155557](https://www.ncbi.nlm.nih.gov/pubmed/15155557) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `von_1995.pdf` | von Rosensteil NA et al., Macrolide antibacterials. Drug interact…, Drug safety (1995) | pgx | 7 | [10.2165/00002018-199513020-00005](https://doi.org/10.2165/00002018-199513020-00005) | [7576262](https://www.ncbi.nlm.nih.gov/pubmed/7576262) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-08 05:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbas_2000 | not_relevant | 0 | 0 | The paper focuses on the in vitro metabolism of cilostazol and only mentions felodipine as a CYP3A probe substrate for correlation analysis, without reporting pharmacogenomic effects on felodipine's PK/PD parameters. |
| PD | Albengres_1998 | not_relevant | 0 | 0 | The text is a review of drug interactions involving antifungals and mentions felodipine only as a victim drug in a pharmacokinetic interaction, without reporting any pharmacodynamic or exposure-response data. |
| PD | Alker_1991 | not_relevant | 3 | 2 | The paper reports in vitro IC50 and in vivo ED50 for a new compound (2) and compares PK parameters to felodipine, but does not provide a concentration-effect or dose-response curve or specific PD parameters for felodipine itself. |
| popPK | Askholt_1986 | irrelevant | 2 | 5 | The study is an in-vitro/isolated organ pharmacodynamic and kinetic study in rabbit hearts, not a systemic population pharmacokinetic study in a whole animal or human subject. |
| PGx | Bailey_1998 | not_relevant | 2 | 0 | The paper discusses grapefruit juice-drug interactions and mentions individual variability in CYP3A4 expression, but it does not report specific pharmacogenomic effects of gene variants on felodipine PK parameters. |
| PGx | Bailey_2000 | not_relevant | 0 | 0 | The paper investigates a food-drug interaction (grapefruit) and CYP3A4 inhibition, not a pharmacogenomic effect based on genetic variants. |
| PGx | Bailey_2004 | not_relevant | 0 | 0 | The paper discusses drug-food interactions (grapefruit juice) and general CYP3A4/P-gp mechanisms, but does not report specific pharmacogenomic effects of gene variants on felodipine PK/PD. |
| PD | Bainbridge_1993 | not_relevant | 3 | 2 | The study compares PK and PD indices (variability, trough levels) between two drugs but does not report a concentration-effect model or numeric PD parameters (e.g., Emax, EC50) for felodipine. |
| PGx | Barham_1994 | not_relevant | 0 | 0 | The paper evaluates CYP2D1 activity in rats using metoprolol as a probe; felodipine is only mentioned as a probe for other CYP isoforms showing no difference between strains, and no pharmacogenomic effect on felodipine PK/PD is reported. |
| PGx | Benet_2003 | not_relevant | 0 | 0 | The paper investigates transporter-enzyme interactions (P-gp/CYP3A4) and drug-drug interactions, not pharmacogenomic effects of gene variants on felodipine PK/PD. |
| PGx | Benet_2004 | not_relevant | 0 | 0 | The paper investigates transporter-enzyme interactions using inhibitors and cell models, not the effect of genetic variants on felodipine pharmacokinetics. |
| popPK | Bergstrand_2008_PAGE | relevant | 9 | 3 | The study is a mechanistic PK/PD modeling study for felodipine in humans, but the specific quantitative parameter values (CL, V, ka, etc.) are described qualitatively or by percentage changes rather than listed as explicit numeric estimates in the provided text. |
| popPK | Blychert_1992 | irrelevant | 0 | 0 | no_text gate: only 74 chars of text extracted (&lt; 400) |
| popPK | Blychert_1992_2 | relevant | 8 | 2 | The study reports qualitative PK trends (increased half-life, decreased clearance with age) and Emax model parameters, but specific numeric PK values (CL, V, t1/2) are not present in the provided abstract text. |
| popPK | Brochot_2024_PAGE | irrelevant | 0 | 0 | The paper is a methodological study comparing modeling approaches using simulated PBPK data, and felodipine is used only as one of six simulated compounds to test the methodology, not as the subject of original PK parameter estimation. |
| PD | Chaturvedi_2014 | not_relevant | 1 | 0 | The paper is a systematic review that explicitly concludes there is no consistent dose-response relationship for felodipine and does not provide numeric PD parameters or concentration-effect curves. |
| PD | Chaturvedi_2014_2 | not_relevant | 1 | 0 | The paper is a systematic review that reports mean blood pressure changes for felodipine compared to placebo but explicitly states that no consistent dose-response relationship was observed, providing no numeric PD parameters (Emax, EC50, etc.) or concentration-effect curves. |
| PGx | Chen_2018 | not_relevant | 0 | 0 | The paper is a review of food-drug interactions (fruit juices) and does not report pharmacogenomic effects (gene variants) on felodipine PK/PD. |
| PGx | Chen_2025 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (felodipine inhibiting tamoxifen metabolism) and does not report any pharmacogenomic effects (gene variants) on felodipine's PK or PD parameters. |
| PGx | Chimienti_1994 | not_relevant | 0 | 0 | The paper reports clinical efficacy and plasma concentrations in a general patient population but does not investigate the impact of any gene variant or genotype on pharmacokinetic or pharmacodynamic parameters. |
| PD | Diepens_2004 | not_relevant | 0 | 0 | The paper uses felodipine only as a negative control to demonstrate that transcellular calcium transport is not mediated by voltage-operated calcium channels; no dose-response or exposure-response relationship for felodipine is reported. |
| PGx | Dresser_2017 | not_relevant | 0 | 0 | The study investigates food-drug interactions (coffee/grapefruit) on felodipine PK, not the effect of gene variants or genotypes. |
| popPK | Edgar_1987 | relevant | 10 | 0 | The study describes a two-compartment model for felodipine in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Ericsson_1999 | irrelevant | 0 | 0 | no_text gate: only 160 chars of text extracted (&lt; 400) |
| PD | Ericsson_1999 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of clevidipine, not felodipine, and does not report PD parameters for the target drug. |
| PGx | Fasinu_2013 | not_relevant | 0 | 0 | The paper investigates chemical CYP3A4 inhibitors (flavonoids/polymers) and does not report any pharmacogenomic effects (gene variants) on felodipine PK/PD. |
| PGx | Fasinu_2017 | not_relevant | 0 | 0 | The paper investigates the effect of a chemical inhibitor (8-arm-PEG) on CYP3A4-mediated metabolism, not the effect of a genetic variant or genotype on pharmacokinetics. |
| PGx | Fraser_2015 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (clarithromycin vs. azithromycin) and fracture risk, not the effect of a specific gene variant or genotype on the pharmacokinetics or pharmacodynamics of felodipine. |
| PGx | Fuhr_1998 | not_relevant | 0 | 0 | The paper discusses a drug-food interaction (grapefruit juice) affecting CYP3A4, not a pharmacogenomic effect based on a specific gene variant or genotype. |
| PGx | Fuhr_2022 | not_relevant | 0 | 0 | The paper develops a PBPK/PD model for felodipine to predict drug-drug interactions (DDIs) with CYP3A4 inhibitors/inducers, but it does not report pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Fuhr_2022_PAGE | irrelevant | 3 | 0 | Felodipine is used as a comparator/victim drug for a PBPK grapefruit interaction model, and no specific felodipine PK parameter values are provided in the text. |
| PGx | Fujita_2004 | not_relevant | 0 | 0 | The paper is a review of food-drug interactions involving CYP3A4 and does not report pharmacogenomic effects (gene variants) on felodipine PK/PD. |
| PGx | Galetin_2002 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (quinidine/haloperidol) on CYP3A4 activity in vitro, not the effect of a genetic variant on felodipine pharmacokinetics or pharmacodynamics. |
| PGx | Galetin_2003 | not_relevant | 0 | 0 | The paper reports in vitro CYP3A4 substrate interaction kinetics, not pharmacogenomic effects on PK/PD parameters. |
| PGx | Gandhi_2013 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (clarithromycin vs azithromycin) and clinical outcomes (AKI, mortality), but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PD | Gelal_2005 | not_relevant | 2 | 1 | The study reports only qualitative cardiovascular measurements (BP/HR) and concludes no significant difference, without providing numeric PD parameters or concentration-effect curves. |
| PGx | Gomo_2011 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (CYP3A4 inhibition by felodipine affecting sorafenib PK), not a pharmacogenomic effect (gene variant/genotype) on felodipine's PK/PD. |
| PD | Grind_1993 | not_relevant | 0 | 0 | The study reports no significant change in warfarin pharmacokinetics or dose requirement (PD) with felodipine, providing no numeric PD parameters or exposure-response relationship. |
| popPK | Guo_2007 | irrelevant | 0 | 0 | no_text gate: only 117 chars of text extracted (&lt; 400) |
| PGx | Halliday_1995 | not_relevant | 0 | 0 | The paper investigates the metabolism of halofantrine, not felodipine, and only uses felodipine as a CYP3A4 marker substrate to correlate with halofantrine metabolism rates. |
| PGx | Harris_2003 | not_relevant | 0 | 0 | The paper discusses dietary effects (food-drug interactions) on drug metabolism, not pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PGx | Henriot_2025 | not_relevant | 0 | 0 | The paper focuses on PBPK modeling of CYP3A4 expression and mucosal permeability, not on the impact of specific gene variants or genotypes on pharmacokinetic parameters. |
| PGx | Hisaka_2009 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (DDIs) involving CYP3A4 inhibitors, not pharmacogenomic effects of gene variants on felodipine pharmacokinetics. |
| popPK | HÉNIN_2009_PAGE | irrelevant | 0 | 0 | The study is a methodological investigation into deriving GI tablet position using MCM data and explicitly states that PK parameters were estimated "elsewhere" (reference 2), with no quantitative felodipine PK parameter values provided in this text. |
| PD | Ide_1994 | not_relevant | 0 | 0 | The provided text is metadata for the GROBID software and does not contain any scientific content regarding felodipine or pharmacodynamics. |
| PGx | Jalava_1997 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (CYP3A4 inhibition by itraconazole) rather than a pharmacogenomic effect based on a specific gene variant or genotype. |
| PGx | Jing_2016 | not_relevant | 0 | 0 | The paper reports formulation effects on bioavailability, not pharmacogenomic effects. |
| PGx | Kakar_2004 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (grapefruit juice/felodipine) and does not report any pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Kim_2014 | irrelevant | 2 | 1 | The study is an in silico simulation/mechanistic modeling paper that does not report standard quantitative population PK parameters (CL, V, Q) for felodipine, and the few numeric values present are limited to summary statistics (tmax, Cmax, AUC) from a referenced study rather than derived disposition parameters. |
| PGx | Klotz_2002 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (CYP3A4/P-gp) for felodipine but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Larsson_1990 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| PD | Larsson_1990 | not_relevant | 0 | 0 | The provided text is only the title of the paper and does not contain the full text, data, or numeric PD parameters required to assess the pharmacodynamic relationship. |
| PGx | Lee_2022 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (inhibition by 20(S)-protopanaxadiol) rather than pharmacogenomic effects (gene variants) on felodipine PK/PD. |
| PGx | Lown_1997 | not_relevant | 0 | 0 | The study investigates the effect of grapefruit juice (an environmental factor) on CYP3A4 expression and felodipine PK, not the effect of a genetic variant or genotype. |
| PD | Lundahl_1995 | not_relevant | 2 | 1 | The study reports qualitative changes in hemodynamics (BP, HR) and PK parameters (Cmax, AUC) but does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative concentration-effect relationship. |
| PGx | Malhotra_2001 | not_relevant | 0 | 0 | The paper investigates a food-drug interaction (juice) and CYP3A4 inhibition, but does not report any pharmacogenomic effects based on gene variants or genotypes. |
| PGx | Mathur_2013 | not_relevant | 0 | 0 | The paper investigates the metabolism of BI 11634 by CYP3A4 and does not report pharmacogenomic effects on the PK or PD of felodipine. |
| popPK | Mills_1985 | irrelevant | 0 | 0 | The study investigates in vitro binding of felodipine to calmodulin, not pharmacokinetic disposition parameters. |
| popPK | Mills_1985_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of metal ion effects on calmodulin-felodipine binding, not a pharmacokinetic study. |
| PD | Mills_1985_2 | not_relevant | 0 | 0 | The paper describes in vitro binding affinity and allosteric modulation of calmodulin by metal ions, not a pharmacodynamic exposure-response or dose-response relationship for the drug felodipine in a biological system. |
| popPK | Minarovic_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of felodipine's fluorescence binding to receptors, not a pharmacokinetic study reporting disposition parameters. |
| PD | Minarovic_1998 | not_relevant | 3 | 2 | The paper reports binding affinity (Kd) and Hill coefficients for felodipine binding to receptors, which are pharmacological binding parameters, but does not report a pharmacodynamic exposure-response or dose-response relationship for a physiological effect (e.g., blood pressure, heart rate) with numeric PD parameters like Emax or EC50. |
| PGx | Mitsui_2014 | not_relevant | 0 | 0 | The paper validates a transgenic mouse model for predicting human clearance and does not report pharmacogenomic effects of human gene variants on felodipine PK/PD. |
| PD | Movsesian_1984 | not_relevant | 0 | 0 | The paper studies BAY K 8644, not felodipine. |
| popPK | Mujumdar_2000 | irrelevant | 0 | 0 | Felodipine is used only as a calcium channel blocker inhibitor in an in-vitro mechanistic study of homocysteine signaling, with no pharmacokinetic parameters reported. |
| PD | Mujumdar_2000 | not_relevant | 0 | 0 | The paper reports an EC50 for homocysteine, not felodipine; felodipine is only mentioned qualitatively as an inhibitor that abolished the signal. |
| PGx | Nagaya_2025 | not_relevant | 0 | 0 | The paper uses felodipine as a probe substrate to validate a pharmacokinetic prediction method (RAF) but does not report any pharmacogenomic effects (gene variants) on felodipine's PK or PD parameters. |
| PGx | Ohno_2007 | not_relevant | 0 | 0 | The paper focuses on predicting CYP3A4-mediated drug-drug interactions using standard inhibitors, not on pharmacogenomic effects of gene variants on felodipine PK/PD. |
| PGx | Paine_2006 | not_relevant | 0 | 0 | The study investigates a food-drug interaction (grapefruit juice) rather than a pharmacogenomic effect (gene variant/genotype). |
| popPK | Palmero_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of mitochondrial calcium transport in bovine adrenal medulla, not a pharmacokinetic study of felodipine. |
| PGx | Pea_2001 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions in the ICU and mentions felodipine only as a drug at risk of interaction, without reporting any pharmacogenomic effects or specific PK/PD data for felodipine. |
| PD | Prisant_1992 | not_relevant | 1 | 0 | The text is a general review of drug delivery systems for hypertension and mentions felodipine only in the context of formulation types, without providing any pharmacodynamic data, exposure-response analysis, or numeric parameters. |
| PD | Põder_2003 | not_relevant | 2 | 1 | The study reports qualitative pharmacodynamic interactions and mean effect differences (e.g., QS2i change) but does not provide concentration-effect data, dose-response curves, or numeric PD parameters (Emax, EC50) for felodipine. |
| PD | Rameis_1993 | not_relevant | 2 | 0 | The text is a general review of calcium antagonists that qualitatively mentions plasma-concentration-response relationships exist but provides no specific numeric PD parameters or data for felodipine. |
| PGx | Reddy_2021 | not_relevant | 0 | 0 | The paper investigates felodipine as a PXR agonist and its binding properties, but does not report how genetic variants affect the pharmacokinetics or pharmacodynamics of felodipine. |
| popPK | Riggs_1997 | irrelevant | 2 | 0 | The paper is a review summarizing population PK/PD approaches using felodipine as an example, but it does not provide original quantitative parameter values in the evidence. |
| popPK | RodriguezFernandez_2024_PAGE | irrelevant | 0 | 0 | Felodipine is used only as a comparator in a PBPK food-effect study, and no specific quantitative PK parameters (CL, V, etc.) are reported for it. |
| popPK | Sahi_2003 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| PD | Sahi_2003 | not_relevant | 0 | 0 | The paper focuses on the molecular mechanism of Avasimibe (PXR activation) and does not report pharmacodynamic or exposure-response data for felodipine. |
| PGx | Sahi_2003 | not_relevant | 0 | 0 | The paper focuses on the mechanism of avasimibe inducing CYP3A4 and MDR1 via PXR, and does not report pharmacogenomic effects on felodipine PK/PD parameters. |
| PGx | Salem_2023 | not_relevant | 0 | 0 | The paper investigates the effect of celiac disease (a physiological/pathological condition) on felodipine PK, not the effect of a specific gene variant or genotype. |
| PD | Sarsero_1998 | not_relevant | 0 | 0 | The provided text is only a title and does not contain the full text, data, or numeric PD parameters required to assess the exposure-response relationship for felodipine. |
| PGx | Schnack_2001 | not_relevant | 0 | 0 | The paper discusses antihypertensive treatments in diabetes and mentions the ACE gene polymorphism, but does not report any pharmacogenomic effect on the PK or PD of felodipine. |
| popPK | Sibille_2026 | irrelevant | 0 | 0 | The study is an antiviral mechanistic investigation where felodipine is used only as a weak binder/comparator, with no pharmacokinetic parameters reported. |
| PGx | Snyder_2014 | not_relevant | 0 | 0 | The study evaluates felodipine as a perpetrator of drug-drug interactions in a small cohort without reporting any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Soons_1993 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| PGx | Sridhar_2014 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (hesperetin) in rats, not pharmacogenomic effects of gene variants on felodipine PK/PD. |
| popPK | Tabrizchi_1994 | irrelevant | 0 | 0 | The study is a pharmacodynamic/mechanistic investigation of calcium channels in rat hindquarters, not a pharmacokinetic study, and reports no disposition parameters for felodipine. |
| popPK | Tabrizchi_1995 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of calcium channel effects on pulmonary artery contractions, not a pharmacokinetic study. |
| PD | Tabrizchi_1995 | not_relevant | 4 | 2 | The paper reports qualitative changes in EC50 and maximum response for felodipine in an ex vivo tissue model, but does not provide the specific numeric values for these parameters in the text. |
| PGx | Takanaga_2000 | not_relevant | 0 | 0 | The paper models the pharmacokinetic interaction between felodipine and grapefruit juice (dietary factor), not a pharmacogenomic effect based on gene variants or genotypes. |
| PGx | Upton_1991 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions affecting theophylline clearance, not pharmacogenomic effects on felodipine. |
| PGx | Venkatakrishnan_2000 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions involving antifungal agents and does not report pharmacogenomic effects (gene variants) on felodipine PK/PD. |
| popPK | Wade_1995 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| PGx | Walsky_2004 | not_relevant | 0 | 0 | The paper describes the validation of in vitro assays for CYP450 activities, including felodipine dehydrogenase, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PD | Walsky_2005 | not_relevant | 0 | 0 | The paper focuses on in vitro CYP2C8 inhibition by 209 drugs and does not report pharmacodynamic or exposure-response data for felodipine. |
| popPK | Wanstall_1991 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of felodipine's vasorelaxant effects on rat pulmonary artery, reporting no pharmacokinetic parameters. |
| PGx | Xia_2012 | not_relevant | 0 | 0 | The study investigates the inhibitory effects of dihydropyridines on CYP3A4 activity and structure-activity relationships, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Yan_2012 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (felodipine affecting indapamide PK) and does not report any pharmacogenomic effects (gene variants) on felodipine. |
| PGx | Ye_2024 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of blonanserin, not felodipine; felodipine is only mentioned as an inhibitor of blonanserin metabolism. |
| popPK | Zhao_2016 | relevant | 8 | 2 | The study reports pharmacokinetic parameters for felodipine in beagle dogs, but the specific numeric values are not present in the provided evidence text. |
| PGx | von_1995 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving macrolides and mentions felodipine only as a rare interaction partner, without reporting any pharmacogenomic effects or specific PK/PD parameter changes. |
| PGx | Štěpánková_2016 | not_relevant | 0 | 0 | The paper investigates the effect of felodipine enantiomers on CYP450 expression and activity in vitro, not the effect of a human gene variant on felodipine pharmacokinetics or pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfelodipine%5D&amp;body=Drug%3A%20felodipine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_felodipine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 03:12 UTC</sub>
