<template>
    <el-drawer :show-close="false" v-model="drawerVisible" title="Timeline Paket" :with-header="true" :size="drawerSize"
        :before-close="handleClose">
        <template #header="{ close, titleId, titleClass }">
            <div class="d-flex flex-column">
                <h4 :id="titleId" :class="titleClass">Timeline Paket</h4>
                <div class="mt-2">
                    <div class="d-flex align-items-center position-relative my-1">
                        <span class="svg-icon svg-icon-1 position-absolute ms-6">
                            <i class="bi bi-search fs-2"></i>
                        </span>
                        <input type="text" v-model="searchQuery" @input="doSearchTimeline()"
                            class="form-control w-100 ps-15" placeholder="Cari Timeline" />
                    </div>
                </div>
            </div>
        </template>
        <div class="mt-0">
            <div class="timeline">           
                <!-- {{ dsTimeline }} -->
                <template v-for="(item, index) in dsTimeline" :key="item?.kode_timeline">
                    <div class="timeline-item" :class='hideshow(item,index)' :id="`timelineItem-${index}`">
                        <div class="timeline-line w-20px"></div>
                        <div class="timeline-icon symbol symbol-circle symbol-20px me-4">
                            <div class="symbol-label" :class="bgIconColor(item.status_paket_mitra_timeline,item)">
                                <span class="pulse-ring"></span>
                            </div>
                        </div>
                        <div class="timeline-content mt-n4" :class="setClassTlContent(item)" @click="clickCurrentContent(item)" style="cursor: pointer;">
                            <div class="d-flex flex-wrap justify-content-between align-items-center">
                                <div class="d-flex align-items-center">
                                    <span class="fw-bold fs-7 text-capitalize">{{ item.nama_timeline
                                    }}</span>
                                </div>
                            </div>
                            <div class="my-2 d-flex flex-wrap gap-2">
                                <template>
                                    <div class="badge badge-light-warning text-danger badge-sm border border-warning p-2">
                                        {{ parserColumnValue('dateOnly', item.start_date) }}
                                        -
                                        {{ parserColumnValue('dateOnly', item.end_date) }}
                                    </div>
                                </template>
                                <div class="badge badge-sm border border-gray-300 p-2 text-capitalize"
                                :class="parserBadgeClass('refStatusMitraTimeline', item.status_paket_mitra_timeline   )">{{
                                        item.status_paket_mitra_timeline == 'ONHOLD' ?  'On hold' : item.status_paket_mitra_timeline }}</div>
                            </div>
                            <div class="">
                                <p class="text-gray-700 fs-8" style="text-align:justify;">{{
                                    item.deskripsi }}</p>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </el-drawer>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { getAssetPath } from "@/core/helpers/assets";
import { parserColumnValue, parserBadgeClass } from "@/core/helpers/parser";
import { useRouter, useRoute } from 'vue-router';

export default defineComponent({
    name: "show-comp-timeline-drawer",
    components: {
    },
    props: {
        paketData: { type: Object, required: true },
        timeline: { type: Object, required: true },
        visible: { type: Boolean, required: true },
        currentSet:{ type: Object, required: true },
    },
    emits: ['drawerClose','currentTl'],
    setup(props, { emit }) {
        const route = useRoute();
        const router = useRouter();

        const screenWidth = ref(window.visualViewport?.width || 0);
        const screenHeight = ref(window.visualViewport?.height || 0);
        const scrollTargetSection2 = ref()
        const updateScreenSize = () => {
            screenWidth.value = window.visualViewport?.width || 0;
            screenHeight.value = window.visualViewport?.height || 0;
        };
        const drawerSize = ref('35%');
        const setDrawerSize = () => {
            if (screenWidth.value <= 425) {
                drawerSize.value = '100%';
            } else if (screenWidth.value <= 768) {
                drawerSize.value = '360px';
            } else {
                drawerSize.value = '500px';
            }
        }

        onMounted(() => {
            window.visualViewport?.addEventListener('resize', updateScreenSize);
            setDrawerSize();
        });

        onUnmounted(() => {
            window.visualViewport?.removeEventListener('resize', updateScreenSize);
            setDrawerSize();
        });

        const drawerVisible = ref<Boolean>(false);
        const dsTimeline = ref<any>(props.timeline);
        watch(() => props.visible, (first, second) => {
            drawerVisible.value = first;
            dsTimeline.value = { ...props.timeline };
            checkindex()
        });

        // Watch for route changes
        watch(route, (newRoute, oldRoute) => {
            // Check if route is the same path, but only query parameters change
            if (newRoute.path === oldRoute.path && newRoute.query !== oldRoute.query) {
                drawerVisible.value = false;
                
            }
        });
        const handleClose = () => {
            emit('drawerClose', true);
        };

        const scrollTarget = ref<HTMLElement | any>();
        const searchQuery = ref('');
        const doSearchTimeline = () => {
            let data = props.timeline.filter(item => item.nama_timeline.toLowerCase().includes(searchQuery.value.toLowerCase()));
            dsTimeline.value = data
        };

        const bgIconColor = (status: any,item:any) => {
            let clsBg = '';
            // console.log(item)
            if (status == 'DONE') {
                clsBg = 'bg-success';
            } else if (status == 'FAIL' ) {
                clsBg = 'bg-danger';
            } else if (status == 'OPEN' ) {
                clsBg = 'bg-primary';
            }
            else if (status == 'WAIT' ) {
                clsBg = 'bg-secondary';
            }
            return clsBg;
        }

        const checkindex = ()=>{
            let data = props.currentSet
            let item = props.timeline.findIndex(item => item?.kode_timeline === data?.kode_timeline );
            // console.log(item)
            
            scrollToItem(item-1);
            
        }
        const scrollToItem = (index) => {
            nextTick(() => {
                const target = document.getElementById(`timelineItem-${index}`);
            // console.log(target)
                if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        };
        const setClassTlContent = (item: any) => {
            let cls = '';
            /* Check Router */
            if (route.query.tlc == item.kode_timeline) {
                if (item.ref_status > 1 ) {
                    cls += 'bg-light-warning';
                }
            }
            /* Check Status */
            if (['WAIT'].includes(item.status_paket_mitra_timeline)) {
                cls += ' opacity-50';
            }else{
                cls += ' hover-elevate-up';
            }
            return cls;
        }
        const clickCurrentContent = (item:any)=>{
            emit('currentTl', item);
            emit('drawerClose', true);
        }

        const hideshow = (item:any,index)=>{
            setTimeout(() => {
                if(['FAIL'].includes(item.status_paket_mitra_timeline)){
                    // console.log(props.currentSet)
                    if(item.kode_timeline !== props.currentSet.kode_timeline){
                        const target = document.getElementById(`timelineItem-${index}`);
                        // console.log(document.getElementById(`timelineItem-${index}`))
                        if (target) {
                            target.hidden = true; // Explicitly set hidden to true
                        } 
                    }
                }
            },100)
        }
        return {
            hideshow,
            screenWidth,
            screenHeight,
            drawerSize,
            getAssetPath,
            parserColumnValue,
            parserBadgeClass,
            handleClose,
            drawerVisible,
            dsTimeline,

            searchQuery,
            doSearchTimeline,
            route,

            bgIconColor,
            setClassTlContent,
            clickCurrentContent
        };
    },
});
</script>